import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const User = Parse.Object.extend('_User');
    const query = new Parse.Query(User)
    query.equalTo('objectId', body.userId)
    try {
        const user = await query.first({sessionToken: body.sessionToken, useMasterKey:true});

        if(body.all === 1) {

            // search for all social media
            const SocialMedia = Parse.Object.extend('UserSocialMedia');
            const querySocialMedia = new Parse.Query(SocialMedia)
            querySocialMedia.equalTo('user', {className: "_User", objectId: body.userId, __type: "Pointer"});
            const socialMedia = await querySocialMedia.find();

            // search for oldSubs
            const OldSubs = Parse.Object.extend('OldSubscriptions');
            const queryOldSubs = new Parse.Query(OldSubs)
            queryOldSubs.equalTo('user', {className: "_User", objectId: body.userId, __type: "Pointer"});
            const oldSubs = await queryOldSubs.find();

            // search for active sub
            const Sub = Parse.Object.extend('Subscription');
            const querySub = new Parse.Query(Sub)
            querySub.equalTo('user', {className: "_User", objectId: body.userId, __type: "Pointer"});
            const sub = await querySub.find();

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
            const actions = await queryActions.find();

            await socialMedia.destroyAll({useMasterKey:true});
            await oldSubs.destroyAll({useMasterKey:true});
            await sub.destroyAll({useMasterKey:true});
            await instruments.destroyAll({useMasterKey:true});
            await instrumentsMedia.destroyAll({useMasterKey:true});
            await actions.destroyAll({useMasterKey:true});
        }

        const Session = Parse.Object.extend('_Session');
        const querySession = new Parse.Query(Session);
        querySession.equalTo('user', {className: "_User", objectId: body.userId, __type: "Pointer"})
        const session = await querySession.first({useMasterKey:true});
        await session.destroy({useMasterKey:true});
        return await user.destroy({useMasterKey:true});

    } catch(error: any) {
        return error.message
    }

})