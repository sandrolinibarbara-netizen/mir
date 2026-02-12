import Parse from "~/parseServer";
import Stripe from 'stripe';
export default defineEventHandler(async (e) => {
    const {startAfter} = await readBody(e)
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);

    const User = Parse.Object.extend('_User');
    const query = new Parse.Query(User);


    try {
        if(startAfter !== null) {
            const trialingSubs = await stripe.subscriptions.list({
                limit: 10,
                status: 'trialing',
                starting_after: startAfter,
            })
            const userStripeIds = trialingSubs.data.map(el => el.customer);
            query.containedIn("stripeID", userStripeIds);
            const users = await query.find({json:true});

            return await Promise.all([trialingSubs, users]);
        }

    } catch(error: any) {
        return error.message
    }

})