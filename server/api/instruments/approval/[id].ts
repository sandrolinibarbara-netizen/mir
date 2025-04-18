import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const {sessionToken} = await readBody(event);
    const id = getRouterParam(event, 'id')
    const Hystory = Parse.Object.extend('ActionHystory');
    const query = new Parse.Query(Hystory);
    query.include("agent");
    query.include("receiver");
    query.include("description");
    query.include("instrument");
    query.include("action");
    query.equalTo("instrument", {className: "Instrument", objectId: id, __type: "Pointer"});
    try {
        return await query.find({sessionToken});

    } catch(error: any) {
        return error.message;
    }

})