import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, 'id');
    const {sessionToken} = await readBody(event);
    const Sub = Parse.Object.extend('Subscription');
    const querySub = new Parse.Query(Sub)
    querySub.include("user");
    querySub.equalTo("user", {className: "_User", objectId: id, __type: "Pointer"});
    querySub.include("userStatus");

    try {
        return await querySub.find({sessionToken});

    } catch(error: any) {
        return error.message
    }

})