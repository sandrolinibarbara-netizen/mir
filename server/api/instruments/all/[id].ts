import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const id = getRouterParam(event, 'id')
    const Instrument = Parse.Object.extend('Instrument');
    const query = new Parse.Query(Instrument);
    query.include("owner");
    query.equalTo("objectId", id);

    const Media = Parse.Object.extend('InstrumentMedia');
    const queryMedia = new Parse.Query(Media);
    queryMedia.include('instrument');
    queryMedia.equalTo("instrument", {className: "Instrument", objectId: id, __type: "Pointer"});
    queryMedia.equalTo("isActive", true);
    try {
        const instrument = await query.first();
        const media = await queryMedia.find();
        return {instrument, media}

    } catch(error: any) {
        console.log(error.message)
        return error.message
    }

})