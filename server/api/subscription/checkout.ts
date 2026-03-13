import { createError, defineEventHandler, readBody } from "h3";
import { prepareSubscriptionCheckout } from "../../utils/subscriptionCheckout";

export default defineEventHandler(async(e) => {
    const {productID, customerID, subType, interval, promoCode} = await readBody(e);

    try {
        const {
            stripe,
            plan,
            promotionCode,
            discounts,
            trialPeriodDays,
        } = await prepareSubscriptionCheckout({
            productID,
            customerID,
            subType,
            interval,
            promoCode,
        });

        const subscription = await stripe.subscriptions.create({
            customer: customerID,
            items: [{
                price: plan.id,
            }],
            payment_behavior: 'default_incomplete',
            expand: ['latest_invoice.payment_intent'],
            metadata: {
                sub_name: subType,
                ...(promotionCode ? { promo_code: promotionCode.code } : {}),
            },
            trial_period_days: trialPeriodDays,
            ...(discounts.length > 0 ? { discounts } : {}),
        });

        const latestInvoice =
            subscription.latest_invoice && typeof subscription.latest_invoice !== 'string'
                ? subscription.latest_invoice
                : null;
        const paymentIntent =
            latestInvoice?.payment_intent && typeof latestInvoice.payment_intent !== 'string'
                ? latestInvoice.payment_intent
                : null;

        return {
            subscriptionId: subscription.id,
            clientSecret: paymentIntent?.client_secret,
        };
    } catch(error) {
        console.log((error as Error).message);

        if((error as { statusCode?: number }).statusCode)
            throw error;

        throw createError({
            statusCode: 500,
            statusMessage: (error as Error).message
        })
    }
})
