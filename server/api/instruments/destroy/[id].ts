import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const id = getRouterParam(event, 'id');
    const {sessionToken} = await readBody(event)
    const Instrument = Parse.Object.extend('Instrument');
    const queryInstrument = new Parse.Query(Instrument)
    queryInstrument.equalTo('objectId', id)
    try {
            // search for the instrument
            const instrument = await queryInstrument.first({sessionToken});

            // search for all instrument media
            const InstrumentsMedia = Parse.Object.extend('InstrumentMedia');
            const queryInstrumentMedia = new Parse.Query(InstrumentsMedia);
            queryInstrumentMedia.equalTo("instrument", instrument.id);
            const instrumentMedia = await queryInstrumentMedia.find();

            // search for all actions
            const Actions = Parse.Object.extend('ActionHystory');
            const queryActions = new Parse.Query(Actions);
            queryActions.equalTo("instrument", instrument.id);
            const actions = await queryActions.find({sessionToken});

            await instrument.destroy({sessionToken, useMasterKey:true});
            if(instrumentMedia.length > 0) await Parse.Object.destroyAll(instrumentMedia, {sessionToken, useMasterKey:true});
            await Parse.Object.destroyAll(actions, {sessionToken, useMasterKey:true});

    } catch(error: any) {
        return error.message
    }

})