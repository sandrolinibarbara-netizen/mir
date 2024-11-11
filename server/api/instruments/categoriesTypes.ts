import Parse from "~/parseServer";

export default defineEventHandler(async () => {
    const Types = Parse.Object.extend('InstrumentType');
    const queryTypes = new Parse.Query(Types)
    queryTypes.include("category");

    try {
        return await queryTypes.find({json: true});

    } catch(error: any) {
        return error.message
    }

})