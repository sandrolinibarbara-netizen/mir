import Parse from "~/parseServer";
import {status} from "~/composables/statusIds";
export default defineEventHandler(async (event) => {
    const body = await readBody(event)

    const Instrument = Parse.Object.extend('Instrument');
    const query = new Parse.Query(Instrument);
    query.equalTo('objectId', body.instrumentId)
    try {
        const instrument = await query.find({sessionToken: body.sessionToken});
        instrument[0].set('status', {className: "InstrumentStatus", objectId: status.instrument.published, __type: "Pointer"});
        instrument[0].set('topInstrument', false);
        return await instrument[0].save(null, {sessionToken: body.sessionToken});
    } catch(error: any) {
        return error.message
    }

})