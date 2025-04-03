import Parse from "~/parseServer";
import Stripe from 'stripe';
export default defineEventHandler(async (e) => {
    const {startAfter} = await readBody(e)
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);

    const User = Parse.Object.extend('_User');
    const query = new Parse.Query(User);
    const Instrument = Parse.Object.extend('Instrument');
    const queryInstrument = new Parse.Query(Instrument);
    queryInstrument.include('status');
    queryInstrument.include('type');
    queryInstrument.include('owner');

    const UserSocialMedia = Parse.Object.extend('UserSocialMedia');
    const querySocialMedia = new Parse.Query(UserSocialMedia);
    querySocialMedia.include('user');


    try {
        if(startAfter !== null) {
            const activeSubs = await stripe.subscriptions.list({
                limit: 10,
                status: 'active',
                starting_after: startAfter,
            })
            const userStripeIds = activeSubs.data.map(el => el.customer);
            query.containedIn("stripeID", userStripeIds);
            const users = await query.find({json:true});

            const userIds = users.map(el => el.objectId);
            queryInstrument.containedIn("owner", userIds.map(id => {
                return {className: "_User", objectId: id, __type: "Pointer"}
            }));
            querySocialMedia.containedIn("user", userIds.map(id => {
                return {className: "_User", objectId: id, __type: "Pointer"}
            }));

            const instruments = await queryInstrument.find({json:true});
            const socialMedia = await querySocialMedia.find({json:true});
            return await Promise.all([activeSubs, users, instruments, socialMedia]);
        }

    } catch(error: any) {
        return error.message
    }

})