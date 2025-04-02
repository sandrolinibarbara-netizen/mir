import Stripe from "stripe";

export default defineEventHandler(async(e) => {
    const {productID, customerID} = await readBody(e);
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);
    const {data} = await stripe.prices.list({
        product: productID
    })

    try {
        const subscription = await stripe.subscriptions.create({
            customer: customerID,
            items: [{
                price: data[0].id,
            }],
            payment_behavior: 'default_incomplete',
            expand: ['latest_invoice.payment_intent'],
            metadata: {
                sub_name: 'Instrument Maker'
            }
        });

        return {
            subscriptionId: subscription.id,
            clientSecret: subscription.latest_invoice.payment_intent.client_secret,
        };
    } catch(error) {
        console.log((error as Error).message);
        throw createError({
            statusCode: 500,
            statusMessage: (error as Error).message
        })
    }
})