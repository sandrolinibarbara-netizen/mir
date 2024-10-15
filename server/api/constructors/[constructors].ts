import Parse from "~/parse";

export default defineEventHandler(async (event) => {

    const typeConstructor = getRouterParam(event, 'constructors')
    const Role = Parse.Object.extend('_Role');
    const query = new Parse.Query(Role);
    query.equalTo("name", "Constructor");
    try {
        const roles = await query.find();
        let constructors = roles[0].relation('users');
        const data = await constructors.query().find();
        if(typeConstructor === 'persona') {
            return data.filter(el => el.has("name"))
        } else if(typeConstructor === 'company') {
            return data.filter(el => el.has("company"))
        }

    } catch(error: any) {
        return error.message
    }

})