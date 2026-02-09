import Parse from "~/parseServer";
import Stripe from 'stripe';

export default defineEventHandler(async (event) => {
    const body = await readBody(event);
    const stripe = new Stripe(process.env.NUXT_STRIPE_SECRET as string);
    const User = Parse.Object.extend('_User');
    const query = new Parse.Query(User);
    query.equalTo('objectId', body.userId);
    try {
        const user = await query.first({sessionToken: body.sessionToken, useMasterKey:true});

            // search for all social media
            const SocialMedia = Parse.Object.extend('UserSocialMedia');
            const querySocialMedia = new Parse.Query(SocialMedia)
            querySocialMedia.equalTo('user', {className: "_User", objectId: body.userId, __type: "Pointer"});
            const socialMedia = await querySocialMedia.find();

            // search for all instruments
            const Instrument = Parse.Object.extend('Instrument');
            const queryInstrument = new Parse.Query(Instrument)
            queryInstrument.equalTo('owner', {className: "_User", objectId: body.userId, __type: "Pointer"});
            const instruments = await queryInstrument.find();

            // get all instruments ids
            const instrumentsIds = instruments.map(el => el.id);

            // search for all instrument media
            const InstrumentsMedia = Parse.Object.extend('InstrumentMedia');
            const queryInstrumentsMedia = new Parse.Query(InstrumentsMedia);
            queryInstrumentsMedia.containedIn("instrument", instrumentsIds.map(id => {
                return {className: "Instrument", objectId: id, __type: "Pointer"}
            }));
            const instrumentsMedia = await queryInstrumentsMedia.find();

            // search for all actions
            const Actions = Parse.Object.extend('ActionHystory');
            const queryActions = new Parse.Query(Actions);
            queryActions.containedIn("instrument", instrumentsIds.map(id => {
                return {className: "Instrument", objectId: id, __type: "Pointer"}
            }));
            const actions = await queryActions.find({sessionToken: body.sessionToken, useMasterKey:true});

            // search for active sub
            const Sub = Parse.Object.extend('Subscription');
            const querySub = new Parse.Query(Sub)
            querySub.equalTo('user', {className: "_User", objectId: body.userId, __type: "Pointer"});
            const sub = await querySub.find({sessionToken: body.sessionToken, useMasterKey:true});

            if(actions.length > 0) await Parse.Object.destroyAll(actions, {sessionToken: body.sessionToken, useMasterKey:true});
            if(sub.length > 0) {
                const subId = sub[0].get('stripeSubID')
                if(subId) {
                    const subscription = await stripe.subscriptions.retrieve(subId);
                    if(subscription) {
                        await stripe.subscriptions.cancel(subId);
                    }
                }
                await Parse.Object.destroyAll(sub, {sessionToken: body.sessionToken, useMasterKey: true});
            }

            if(socialMedia.length > 0) await Parse.Object.destroyAll(socialMedia, {sessionToken: body.sessionToken, useMasterKey:true});
            if(instruments.length > 0) await Parse.Object.destroyAll(instruments, {sessionToken: body.sessionToken, useMasterKey:true});
            if(instrumentsMedia.length > 0) await Parse.Object.destroyAll(instrumentsMedia, {sessionToken: body.sessionToken, useMasterKey:true});

        const Session = Parse.Object.extend('_Session');
        const querySession = new Parse.Query(Session);
        querySession.equalTo('user', {className: "_User", objectId: body.userId, __type: "Pointer"})
        const session = await querySession.find({sessionToken: body.sessionToken, useMasterKey:true});

        if(session.length > 0) await Parse.Object.destroyAll(session, {sessionToken: body.sessionToken, useMasterKey:true});
        return await user.destroy({sessionToken: body.sessionToken, useMasterKey:true});

    } catch(error: any) {
        return error.message
    }

})