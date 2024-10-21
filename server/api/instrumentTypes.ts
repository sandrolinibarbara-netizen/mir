import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const Type = Parse.Object.extend('InstrumentType');
    const query = new Parse.Query(Type);
    try {
        return await query.find();

    } catch(error: any) {
        return error.message
    }

})