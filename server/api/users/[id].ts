import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const id = getRouterParam(event, 'id');
    const body = await readBody(event)
    const User = Parse.Object.extend('_User');
    const query = new Parse.Query(User);
    query.equalTo("objectId", id);
    try {
        const user = await query.first({sessionToken: body.sessionToken});
        const Sub = Parse.Object.extend('Subscription');
        const querySub = new Parse.Query(Sub);
        querySub.equalTo('user', {className: "_User", objectId: id, __type: "Pointer"})
        querySub.include("userStatus");
        const sub = await querySub.find({sessionToken: body.sessionToken});
        return await Promise.all([user, sub]);
    } catch(error: any) {
        return error.message
    }

})