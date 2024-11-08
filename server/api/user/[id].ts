import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, 'id');
    const body = await readBody(event)
    const Sub = Parse.Object.extend('Subscription');
    const querySub = new Parse.Query(Sub)
    querySub.include("user");
    querySub.include("userStatus");
    querySub.equalTo('user', {className: "_User", objectId: id, __type: "Pointer"})
    try {
        const user = await querySub.first({sessionToken: body.sessionToken});
        const Instrument = Parse.Object.extend('Instrument');
        const queryItem = new Parse.Query(Instrument);
        queryItem.include("status");
        queryItem.include('type');
        queryItem.equalTo('owner', {className: "_User", objectId: id, __type: "Pointer"})
        const instruments = await queryItem.find();
        return await Promise.all([user, instruments]);

    } catch(error: any) {
        return error.message
    }

})