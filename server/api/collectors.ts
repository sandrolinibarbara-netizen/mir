import Parse from "~/parse";

export default defineEventHandler(async () => {

    const Role = Parse.Object.extend('_Role');
    const query = new Parse.Query(Role);
    query.equalTo("name", "Collector");
    try {
        const roles = await query.find();
        let collectors = roles[0].relation('users');
        const data = await collectors.query().find();
        return data.filter(el => el.has("name"))

    } catch(error: any) {
        return error.message
    }

})