import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const pipeline = [
        { $group: { _id: null, max: { $max: '$year' }, min: { $min: '$year' }} }
    ];
    const date = new Parse.Query("Instrument");
    try {
        return await date.aggregate(pipeline)
    } catch(error: any) {
        return error.message
    }

})