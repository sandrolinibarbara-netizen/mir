import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const id = getRouterParam(event, 'id')
    const Media = Parse.Object.extend('InstrumentMedia');
    const query = new Parse.Query(Media);
    query.include('instrument');
    query.equalTo("instrument", {className: "Instrument", objectId: id, __type: "Pointer"});
    query.equalTo("isActive", true);
    try {
        return await query.find();

    } catch(error: any) {
        return error.message
    }

})