import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const id = getRouterParam(event, 'id')
    const Instrument = Parse.Object.extend('Instrument');
    const instruments = new Parse.Query(Instrument);
    instruments.equalTo("owner", {className: "_User", objectId: id, __type: "Pointer"});
    try {
        return await instruments.find();

    } catch(error: any) {
        return error.message
    }

})