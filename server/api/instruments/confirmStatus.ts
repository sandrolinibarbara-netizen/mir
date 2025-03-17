import Parse from "~/parseServer";
import {status} from "~/composables/statusIds";

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const statusIds = {
        'Approved' : status.instrument.approved,
        'Pending' : status.instrument.pending,
        'Published' : status.instrument.published,
    }

    const Instrument = Parse.Object.extend('Instrument');
    const query = new Parse.Query(Instrument);
    query.equalTo('objectId', body.instrumentId)
    try {
        const instrument = await query.find({sessionToken: body.sessionToken, useMasterKey:true});
        instrument[0].set('status', {className: "InstrumentStatus", objectId: statusIds[body.status], __type: "Pointer"});
        return await instrument[0].save();
    } catch(error: any) {
        return error.message
    }

})