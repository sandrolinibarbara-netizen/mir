import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const id = getRouterParam(event, 'id')
    const Instrument = Parse.Object.extend('Instrument');
    const query = new Parse.Query(Instrument);
    query.include("owner");
    query.equalTo("objectId", id);
    try {
        return await query.first();

    } catch(error: any) {
        console.log(error.message)
        return error.message
    }

})