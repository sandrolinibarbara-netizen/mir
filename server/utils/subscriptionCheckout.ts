import Stripe from "stripe";
import { createError } from "h3";

type CheckoutRequest = {
    productID: string,
    customerID: string,
    subType: string,
    interval: string,
    promoCode?: string
}

type CheckoutQuote = {
    originalAmount: number,
    amountDueNow: number,
    currency: string,
    promoCode?: {
        id: string,
        code: string,
        label: string
    },
    message?: string
}

const AUTOMATIC_COUPONS: Record<string, string | undefined> = {
    'Instrument Maker': '7qX7i10z',
};

function createStripeClient() {
    return new Stripe(process.env.NUXT_STRIPE_SECRET as string);
}

function normalizePromoCode(promoCode?: string) {
    const normalized = promoCode?.trim();

    return normalized ? normalized : undefined;
}

function getCouponAmountOff(coupon: Stripe.Coupon, currency: string) {
    if(coupon.currency === currency && coupon.amount_off !== null)
        return coupon.amount_off;

    return coupon.currency_options?.[currency]?.amount_off ?? null;
}

function formatAmount(amount: number, currency: string) {
    return new Intl.NumberFormat('it-IT', {
        style: 'currency',
        currency: currency.toUpperCase(),
    }).format(amount / 100);
}

function formatCouponLabel(coupon: Stripe.Coupon, currency: string) {
    if(coupon.percent_off !== null)
        return `${coupon.percent_off}% di sconto`;

    const amountOff = getCouponAmountOff(coupon, currency);
    if(amountOff !== null)
        return `${formatAmount(amountOff, currency)} di sconto`;

    return coupon.name ?? 'Codice sconto applicato';
}

function getPromotionCodeCustomerId(customer: Stripe.PromotionCode['customer']) {
    if(typeof customer === 'string')
        return customer;

    if(customer && 'id' in customer)
        return customer.id;

    return null;
}

function getDiscounts(subType: string, promotionCodeId?: string) {
    const discounts: Stripe.SubscriptionCreateParams.Discount[] = [];
    const automaticCoupon = AUTOMATIC_COUPONS[subType];

    if(automaticCoupon)
        discounts.push({ coupon: automaticCoupon });

    if(promotionCodeId)
        discounts.push({ promotion_code: promotionCodeId });

    return discounts;
}

async function getPlan(stripe: Stripe, productID: string, interval: string) {
    const { data } = await stripe.prices.list({
        product: productID,
        active: true,
    });

    const plan = data.find(el => el.recurring?.interval === interval);

    if(!plan)
        throw createError({
            statusCode: 400,
            statusMessage: 'Il piano selezionato non e disponibile.',
        });

    return plan;
}

async function resolvePromotionCode(stripe: Stripe, payload: CheckoutRequest, currency: string, amount: number) {
    const promoCode = normalizePromoCode(payload.promoCode);

    if(!promoCode)
        return null;

    const { data } = await stripe.promotionCodes.list({
        code: promoCode,
        active: true,
        limit: 100,
    });

    const matchingCode =
        data.find(code => getPromotionCodeCustomerId(code.customer) === payload.customerID)
        ?? data.find(code => getPromotionCodeCustomerId(code.customer) === null);

    if(!matchingCode || !matchingCode.coupon.valid)
        throw createError({
            statusCode: 400,
            statusMessage: 'Codice sconto non valido o non piu disponibile.',
        });

    const applicableProducts = matchingCode.coupon.applies_to?.products;
    if(applicableProducts && !applicableProducts.includes(payload.productID))
        throw createError({
            statusCode: 400,
            statusMessage: 'Codice sconto non applicabile a questo piano.',
        });

    const minimumAmount =
        matchingCode.restrictions.currency_options?.[currency]?.minimum_amount
        ?? matchingCode.restrictions.minimum_amount;

    if(typeof minimumAmount === 'number' && minimumAmount > amount)
        throw createError({
            statusCode: 400,
            statusMessage: `Questo codice richiede un importo minimo di ${formatAmount(minimumAmount, currency)}.`,
        });

    return matchingCode;
}

export async function prepareSubscriptionCheckout(payload: CheckoutRequest) {
    const stripe = createStripeClient();
    const plan = await getPlan(stripe, payload.productID, payload.interval);
    const promotionCode = await resolvePromotionCode(stripe, payload, plan.currency, plan.unit_amount ?? 0);

    return {
        stripe,
        plan,
        promotionCode,
        discounts: getDiscounts(payload.subType, promotionCode?.id),
        trialPeriodDays: payload.subType === 'Visitor' ? 365 : 0,
    };
}

export async function previewSubscriptionCheckout(payload: CheckoutRequest): Promise<CheckoutQuote> {
    const { stripe, plan, promotionCode, discounts } = await prepareSubscriptionCheckout(payload);
    const originalAmount = plan.unit_amount ?? 0;
    const promoCode = promotionCode
        ? {
            id: promotionCode.id,
            code: promotionCode.code,
            label: formatCouponLabel(promotionCode.coupon, plan.currency),
        }
        : undefined;

    if(payload.subType === 'Visitor') {
        return {
            originalAmount,
            amountDueNow: 0,
            currency: plan.currency,
            promoCode,
            message: promoCode ? 'Il codice verra applicato al primo addebito dopo il periodo gratuito.' : undefined,
        };
    }

    const preview = await stripe.invoices.createPreview({
        customer: payload.customerID,
        subscription_details: {
            items: [
                {
                    price: plan.id,
                },
            ],
        },
        discounts: discounts.length > 0 ? discounts : undefined,
    });

    return {
        originalAmount,
        amountDueNow: preview.amount_due,
        currency: preview.currency,
        promoCode,
    };
}
