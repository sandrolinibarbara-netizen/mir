import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const statusIds = {
        'Approved' : 'lQEFc63ush',
        'Pending' : 'UCCCOZxhe3',
        'Action Requested' : 'NVPYY7oqqg',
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