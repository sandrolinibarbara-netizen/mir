import Stripe from 'stripe';


export default defineEventHandler(async(e) => {
    const {subscriptionId, productId, interval} = await readBody(e);
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);
    try {
        const {data} = await stripe.prices.list({
            product: productId
        })
        const plan = data.filter(el => el.recurring.interval !== interval);
        console.log(plan)

        const subscription = await stripe.subscriptions.retrieve(
            subscriptionId
        );

        const updatedSubscription = await stripe.subscriptions.update(
            subscriptionId, {
                items: [{
                    id: subscription.items.data[0].id,
                    price: plan[0].id,
                }],
            }
        );

        return { subscription: updatedSubscription };
    } catch (error) {
        console.log(error.message);
    }
})