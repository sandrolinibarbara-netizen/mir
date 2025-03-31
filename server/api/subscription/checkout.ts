import Stripe from "stripe";

export default defineEventHandler(async(e) => {
    const {productID} = await readBody(e);
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);
    const {data} = await stripe.prices.list({
        product: productID
    })

    try {
        //   SE FOSSE UN PAYMENT, MA E' UNA SUB
        // const paymentIntent = await stripe.paymentIntents.create({
        //     amount: 1,
        //     currency: data[0].currency,
        //     automatic_payment_methods: {
        //         enabled: true
        //     }
        // })
        //
        // return {secret: paymentIntent.client_secret}
    } catch(error) {
        console.log((error as Error).message);
        throw createError({
            statusCode: 500,
            statusMessage: (error as Error).message
        })
    }
})