import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, 'id');
    const Sub = Parse.Object.extend('Subscription');
    const querySub = new Parse.Query(Sub)
    querySub.include("user");
    querySub.equalTo("user", {className: "_User", objectId: id, __type: "Pointer"});
    querySub.include("userStatus");

    try {
        return await querySub.first();

    } catch(error: any) {
        return error.message
    }

})