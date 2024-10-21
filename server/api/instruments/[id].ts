import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const id = getRouterParam(event, 'id')
    const Instrument = Parse.Object.extend('Instrument');
    const query = new Parse.Query(Instrument);
    query.include("owner");
    query.equalTo("objectId", id);
    try {
        const data = await query.find();
        const ownerId = data[0].get('owner').id;

        const User = Parse.Object.extend('_User');
        const queryRole = new Parse.Query(User);
        queryRole.equalTo("objectId", ownerId);
        const dataRole = await queryRole.find();

        let role = dataRole[0].relation('role');
        const userRole = await role.query().find();

        return await Promise.all([data, userRole])
    } catch(error: any) {
        return error.message
    }

})