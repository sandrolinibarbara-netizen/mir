import Parse from "~/parse";

export default defineEventHandler(async (event) => {

    const id = getRouterParam(event, 'id')
    const Instrument = Parse.Object.extend('Instrument');
    const query = new Parse.Query(Instrument);
    query.equalTo("id", id);
    try {
        return await query.find();
    } catch(error: any) {
        return error.message
    }

})