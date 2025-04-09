import Stripe from "stripe";

export default defineEventHandler(async(e) => {
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);

    try {
        await stripe.billingPortal.configurations.update(
            "bpc_1RBvk5ANcJhbjE849tQNv9Gz",
            {
                metadata: {
                    sub_name: 'Visitor'
                },
            }
        );
        await stripe.billingPortal.configurations.update(
            "bpc_1RBvqcANcJhbjE846n2B8BBI",
            {
                metadata: {
                    sub_name: 'Instrument Maker'
                },
            }
        );
        await stripe.billingPortal.configurations.update(
            "bpc_1RBvqcANcJhbjE84w09mgiK5",
            {
                metadata: {
                    sub_name: 'Collector'
                },
            }
        );
    } catch(error) {
        console.log((error as Error).message);
        throw createError({
            statusCode: 500,
            statusMessage: (error as Error).message
        })
    }
})