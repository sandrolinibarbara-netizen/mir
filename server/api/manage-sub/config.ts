import Stripe from "stripe";

export default defineEventHandler(async(e) => {
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);

    try {
        // await stripe.billingPortal.configurations.create({
        //         features: {
        //             customer_update: {
        //                 allowed_updates: ['name', 'email', 'address', 'phone'],
        //                 enabled: true,
        //             },
        //             invoice_history: {
        //                 enabled: true,
        //             },
        //             payment_method_update: {
        //                 enabled: true
        //             },
        //             subscription_cancel: {
        //                 enabled: true,
        //                 mode: 'immediately',
        //                 proration_behavior: 'none'
        //             },
        //             subscription_update: {
        //                 enabled: true,
        //                 default_allowed_updates: ['price'],
        //                 proration_behavior: 'create_prorations',
        //                 products: [
        //                     {
        //                         prices: ['price_1RHPX2BVQ4hNMNOfxsRYbUnr', 'price_1RHPX2BVQ4hNMNOfyOoHFlLu'],
        //                         product: 'prod_SBn7KKLMNhgAwJ'
        //                     }
        //                 ]
        //             }
        //         },
        //         metadata: {
        //             sub_name: 'Visitor'
        //         },
        //     }
        // );
        // await stripe.billingPortal.configurations.create({
        //         features: {
        //             customer_update: {
        //                 allowed_updates: ['name', 'email', 'address', 'phone'],
        //                 enabled: true,
        //             },
        //             invoice_history: {
        //                 enabled: true,
        //             },
        //             payment_method_update: {
        //                 enabled: true
        //             },
        //             subscription_cancel: {
        //                 enabled: true,
        //                 mode: 'immediately',
        //                 proration_behavior: 'none'
        //             }
        //         },
        //         metadata: {
        //             sub_name: 'Instrument Maker'
        //         },
        //     }
        // );
        // await stripe.billingPortal.configurations.create({
        //         features: {
        //             customer_update: {
        //                 allowed_updates: ['name', 'email', 'address', 'phone'],
        //                 enabled: true,
        //             },
        //             invoice_history: {
        //                 enabled: true,
        //             },
        //             payment_method_update: {
        //                 enabled: true
        //             },
        //             subscription_cancel: {
        //                 enabled: true,
        //                 mode: 'immediately',
        //                 proration_behavior: 'none'
        //             }
        //         },
        //         metadata: {
        //             sub_name: 'Collector'
        //         },
        //     }
        // );

        // await stripe.billingPortal.configurations.update('bpc_1RHQ0rBVQ4hNMNOfYyoOIbuQ', { active: false })
        // await stripe.billingPortal.configurations.update('bpc_1RHQ0rBVQ4hNMNOf5EDjKDeZ', { active: false })
        // await stripe.billingPortal.configurations.update('bpc_1RHQ0vBVQ4hNMNOf5wBMZnhl', {
        //     active: false,
        // })

        return await stripe.billingPortal.configurations.list();

    } catch(error) {
        console.log((error as Error).message);
        throw createError({
            statusCode: 500,
            statusMessage: (error as Error).message
        })
    }
})