import Stripe from 'stripe';

export default defineEventHandler(async(e)=> {
    const {customerId} = await readBody(e);
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);

    try {
        const subscriptions = await stripe.subscriptions.list({
            customer: customerId,
            status: 'active',
            expand: ['data.default_payment_method'],
        });

        return {subscriptions};
    } catch(error) {
        console.log(error.message)
    }
})