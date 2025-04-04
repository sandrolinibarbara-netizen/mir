import Stripe from 'stripe';


export default defineEventHandler(async(e) => {
    const {subscriptionId, priceId} = await readBody(e);
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);
    try {
        const subscription = await stripe.subscriptions.retrieve(
            subscriptionId
        );
        const updatedSubscription = await stripe.subscriptions.update(
            subscriptionId, {
                items: [{
                    id: subscription.items.data[0].id,
                    price: priceId,
                }],
            }
        );

        return { subscription: updatedSubscription };
    } catch (error) {
        console.log(error.message);
    }
})