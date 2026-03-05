import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const Media = Parse.Object.extend('InstrumentMedia');
    const query = new Parse.Query(Media);
    query.include('instrument');
    query.containedIn("instrument", body.instrumentsIds.map(id => {
        return {className: "Instrument", objectId: id, __type: "Pointer"}
    }));
    query.equalTo("isActive", true);
    query.equalTo("type", "image")
    try {
        return await query.find();

    } catch(error: any) {
        return error.message
    }

})