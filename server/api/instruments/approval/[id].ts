import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const {sessionToken} = await readBody(event);
    const id = getRouterParam(event, 'id')
    console.log(id)
    const Hystory = Parse.Object.extend('ActionHystory');
    const query = new Parse.Query(Hystory);
    query.include("agent");
    query.include("instrument");
    query.include("action");
    query.equalTo("instrument", {className: "Instrument", objectId: id, __type: "Pointer"});
    try {
        const res = await query.find({sessionToken});
        console.log(res)
        return res

    } catch(error: any) {
        return error.message;
    }

})