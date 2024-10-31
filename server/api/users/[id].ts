import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const id = getRouterParam(event, 'id');
    const body = await readBody(event)
    const User = Parse.Object.extend('_User');
    const query = new Parse.Query(User);
    query.equalTo("objectId", id);
    query.include('status');
    try {
        const data = await query.find({sessionToken: body.sessionToken});
        let role = data[0].relation('role');
        const userRole = await role.query().find()
        return await Promise.all([data, userRole])
    } catch(error: any) {
        return error.message
    }

})