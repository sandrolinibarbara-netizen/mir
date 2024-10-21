import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const id = getRouterParam(event, 'id')
    const Role = Parse.Object.extend('_Role');
    const query = new Parse.Query(Role);
    query.equalTo("name", "Constructor");
    try {
        const roles = await query.find();
        let constructors = roles[0].relation('users');
        const data = constructors.query();
        data.equalTo("objectId", id);
       return await data.find();

    } catch(error: any) {
        return error.message
    }

})