import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const User = Parse.Object.extend('_User');
    const query = new Parse.Query(User)
    query.equalTo('objectId', body.userId)
    try {
        const user = await query.first({sessionToken: body.sessionToken, useMasterKey:true});
        await user.destroy({useMasterKey:true});
        const Session = Parse.Object.extend('_Session');
        const querySession = new Parse.Query(Session);
        querySession.equalTo('user', {className: "_User", objectId: body.userId, __type: "Pointer"})
        const session = await querySession.first({useMasterKey:true});
        return await session.destroy({useMasterKey:true});
    } catch(error: any) {
        return error.message
    }

})