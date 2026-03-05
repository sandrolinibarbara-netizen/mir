import Stripe from 'stripe';
import Parse from "~/parseServer";
import {status} from "~/composables/statusIds";

export default defineEventHandler(async(e) => {
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);
    const headers = e.node.req.headers;
    const body = await readRawBody(e);
    const signature = headers['stripe-signature'];
    let hookEvent: Stripe.Event;

    try {
        hookEvent = stripe.webhooks.constructEvent(
            body as string,
            signature as string,
            process.env.NUXT_WEBHOOK_SECRET as string
        );

        const dataObject = hookEvent.data.object;

        switch(hookEvent.type) {
            case 'invoice.payment_succeeded':
                if(dataObject['billing_reason'] == 'subscription_create') {
                    // The subscription automatically activates after successful payment
                    // Set the payment method used to pay the first invoice
                    // as the default payment method for that subscription
                    const subscription_id = dataObject['subscription']
                    const payment_intent_id = dataObject['payment_intent']

                    // Retrieve the payment intent used to pay the subscription
                    const payment_intent = await stripe.paymentIntents.retrieve(payment_intent_id);

                    try {
                        const subscription = await stripe.subscriptions.update(
                            subscription_id,
                            {
                                default_payment_method: payment_intent.payment_method,
                            },
                        );

                        console.log("Default payment method set for subscription:" + payment_intent.payment_method);
                    } catch (err) {
                        console.log(err);
                        console.log(`⚠️  Failed to update the default payment method for subscription: ${subscription_id}`);
                    }
                }

                break;
            case 'customer.subscription.deleted':
                const Sub = Parse.Object.extend('Subscription');
                const querySub = new Parse.Query(Sub)
                querySub.equalTo("stripeSubID", dataObject.id);
                querySub.include("userStatus");
                const sub = await querySub.find();
                if(sub.length > 0) {
                    sub[0].set("isActive", false);
                    sub[0].set("userStatus", {className: "UserStatus", objectId: status.user.expired, __type: "Pointer"})
                    await sub[0].save(null, {useMasterKey: true});
                }
                break;

        }

    } catch (error) {
        throw createError({
            statusCode: 400,
            message: (error as Error).message
        })
    }
})