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
    query.equalTo('objectId', body.instrumentId);
    query.include('status');
    try {
        const instrument = await query.first({sessionToken: body.sessionToken});
        instrument.set('status', {className: "InstrumentStatus", objectId: statusIds[body.status], __type: "Pointer"});
        await instrument.save(null, {sessionToken: body.sessionToken});
        return instrument;
    } catch(error: any) {
        return error.message
    }

})