import Stripe from 'stripe';

export default defineEventHandler(async(e) => {
    const {subscriptionId} = await readBody(e);
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);
    try {
        const deletedSubscription = await stripe.subscriptions.cancel(
            subscriptionId,
            // per rimborsare il tempo che non sono stati abbonati
            // vai su https://stackoverflow.com/questions/24790776/stripe-api-refund-after-subscription-cancelled
            // per il codice completo
            // {
            //     prorate: true
            // }
        );

        return { subscription: deletedSubscription };
    } catch (error) {
        console.log(error.message);
    }
})