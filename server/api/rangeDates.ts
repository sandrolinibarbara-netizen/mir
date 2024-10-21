import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const pipeline = [
        { $group: { _id: null, max: { $max: '$yearOfConstruction' }, min: { $min: '$yearOfConstruction' }} }
    ];
    const date = new Parse.Query("Instrument");
    try {
        return await date.aggregate(pipeline)
    } catch(error: any) {
        return error.message
    }

})