import Parse from "~/parse";

export default defineEventHandler(async (event) => {

    const id = getRouterParam(event, 'id')
    const User = Parse.Object.extend('_User');
    const query = new Parse.Query(User);
    query.equalTo("objectId", id);
    try {
        return await query.find();
    } catch(error: any) {
        return error.message
    }

})