import Stripe from 'stripe';
import Parse from "~/parseServer";
import {status} from "~/composables/statusIds";

export default defineEventHandler(async(e) => {
    const {subscriptionId, userId} = await readBody(e);
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);
    const Sub = Parse.Object.extend('Subscription');
    const querySub = new Parse.Query(Sub)
    querySub.include("user");
    querySub.equalTo("user", {className: "_User", objectId: userId, __type: "Pointer"});
    querySub.include("userStatus");

    try {
        const deletedSubscription = await stripe.subscriptions.cancel(
            subscriptionId,
        );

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