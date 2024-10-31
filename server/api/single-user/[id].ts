import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const id = getRouterParam(event, 'id');
    const body = await readBody(event)
    const User = Parse.Object.extend('_User');
    const query = new Parse.Query(User);
    query.equalTo("objectId", id);
    query.include('status');
    try {
        const data = await query.first({json:true, sessionToken: body.sessionToken});
        const Sub = Parse.Object.extend('Subscription');
        const querySub = new Parse.Query(Sub);
        querySub.equalTo("user", {className: "_User", objectId: id, __type: "Pointer"});
        const sub = await querySub.first({json:true});
        data.subType = sub.type;
        data.subActive = sub.isActive;
        console.log(sub)
        return data;
    } catch(error: any) {
        return error.message
    }

})