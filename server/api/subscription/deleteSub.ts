import Stripe from 'stripe';
import Parse from "~/parseClient";
import {status} from "~/composables/statusIds";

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

        const Sub = Parse.Object.extend('Subscription');
        const querySub = new Parse.Query(Sub)
        querySub.include("userStatus");
        querySub.equalTo('user', {className: "_User", objectId: user.id, __type: "Pointer"})
        const sub = await querySub.find();
        if(sub.length > 0) {
            sub[0].set("isActive", false);
            sub[0].set("userStatus", {className: "UserStatus", objectId: status.user.expired, __type: "Pointer"})
            await sub[0].save();
        }

        return { subscription: deletedSubscription };
    } catch (error) {
        console.log(error.message);
    }
})