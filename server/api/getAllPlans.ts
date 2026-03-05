import Stripe from "stripe";

export default defineEventHandler(async(e) => {
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);

    try {
        const prices = await stripe.prices.list({
            expand: ['data.product']
        });

        return prices;
    } catch(error) {
        console.log((error as Error).message);
        throw createError({
            statusCode: 500,
            statusMessage: (error as Error).message
        })
    }
})