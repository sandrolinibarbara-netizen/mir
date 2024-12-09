import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const User = Parse.Object.extend('_User');
    const query = new Parse.Query(User)
    query.equalTo('objectId', body.userId)
    try {
        const user = await query.first({sessionToken: body.sessionToken, useMasterKey:true});
        return user.destroy({useMasterKey:true});

    } catch(error: any) {
        return error.message
    }

})