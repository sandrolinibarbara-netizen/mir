import Stripe from "stripe";

export default defineEventHandler(async(e) => {
    const {customerId, configurationId, userId} = await readBody(e)
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);

    try {
        const session = await stripe.billingPortal.sessions.create({
            customer: customerId,
            configuration: configurationId,
            // return_url: `https://mirweb.it/personal-area/profile/${userId}`,
            // return_url: `http://localhost:3000/personal-area/profile/${userId}`,
            return_url: `https://mir-test.netlify.app/personal-area/profile/${userId}`,
        });
        return {url: session.url}
    } catch(error) {
        console.log((error as Error).message);
        throw createError({
            statusCode: 500,
            statusMessage: (error as Error).message
        })
    }
})