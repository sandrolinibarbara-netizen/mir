import Parse from "~/parseServer";
import Stripe from 'stripe';
import {status} from "~/composables/statusIds";
export default defineEventHandler(async (e) => {
    const {startAfter, endBefore} = await readBody(e)
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);
    try {
        if(startAfter !== null) {
            return await stripe.subscriptions.list({
                limit: 10,
                status: 'active',
                starting_after: startAfter,
            })
        } else if(endBefore !== null) {
            return await stripe.subscriptions.list({
                limit: 10,
                status: 'active',
                ending_before: endBefore
            })
        }

    } catch(error: any) {
        return error.message
    }

})