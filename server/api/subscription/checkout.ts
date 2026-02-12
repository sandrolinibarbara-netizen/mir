import Stripe from "stripe";

export default defineEventHandler(async(e) => {
    const {productID, customerID, subType, interval} = await readBody(e);
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);

    try {
        const {data} = await stripe.prices.list({
            product: productID
        })
        const plan = data.filter(el => el.recurring.interval === interval);
        const trial = subType === 'Visitor' ? 365 : 0;
        const coupon = subType === 'Instrument Maker' ? '7qX7i10z' : undefined

        const subscription = await stripe.subscriptions.create({
            customer: customerID,
            items: [{
                price: plan[0].id,
            }],
            payment_behavior: 'default_incomplete',
            expand: ['latest_invoice.payment_intent'],
            metadata: {
                sub_name: subType
            },
            trial_period_days: trial,
            discounts: [
                {
                    coupon: coupon,
                },
            ],
        });

        return {
            subscriptionId: subscription.id,
            clientSecret: subType === 'Visitor' ? undefined : subscription.latest_invoice.payment_intent.client_secret,
        };
    } catch(error) {
        console.log((error as Error).message);
        throw createError({
            statusCode: 500,
            statusMessage: (error as Error).message
        })
    }
})