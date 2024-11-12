import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const body = await readBody(event)

    const Instrument = Parse.Object.extend('Instrument');
    const query = new Parse.Query(Instrument);
    query.equalTo('objectId', body.instrumentId)
    try {
        const instrument = await query.find({sessionToken: body.sessionToken});
        instrument[0].set('status', {className: "InstrumentStatus", objectId: 'zpgMOJ8CXD', __type: "Pointer"});
        return await instrument[0].save();
    } catch(error: any) {
        return error.message
    }

})