import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, 'id');
    const Sub = Parse.Object.extend('OldSubscriptions');
    const querySub = new Parse.Query(Sub)
    querySub.include("user");
    querySub.equalTo('user', {className: "_User", objectId: id, __type: "Pointer"})
    try {
        return await querySub.find();

    } catch(error: any) {
        return error.message
    }

})