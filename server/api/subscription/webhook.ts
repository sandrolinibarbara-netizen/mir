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
            case 'customer.subscription.deleted':
                const Sub = Parse.Object.extend('Subscription');
                const querySub = new Parse.Query(Sub)
                querySub.equalTo("stripeSubID", dataObject.id);
                querySub.include("userStatus");
                const sub = await querySub.find();
                if(sub.length > 0) {
                    sub[0].set("isActive", false);
                    sub[0].set("userStatus", {className: "UserStatus", objectId: status.user.expired, __type: "Pointer"})
                    await sub[0].save();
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