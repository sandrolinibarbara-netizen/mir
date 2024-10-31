import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const User = Parse.Object.extend('_User');
    const query = new Parse.Query(User);
    query.equalTo('objectId', body.userId)
    try {
        const user = await query.find({sessionToken: body.sessionToken})
        const UserStatus = Parse.Object.extend('UserStatus');
        const queryStatus = new Parse.Query(UserStatus);
        queryStatus.equalTo('name', body.status);
        const status = await queryStatus.first()

    } catch(error: any) {
        return error.message
    }

})