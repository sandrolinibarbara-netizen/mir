import Parse from "~/parseServer";

export default defineEventHandler(async () => {

    const Role = Parse.Object.extend('_Role');
    const query = new Parse.Query(Role);
    query.notEqualTo("name", "Administrator");
    try {
        const roles = await query.find();
        const allUsers = [];
        for(let i = 0; i < roles.length; i++) {
            const users = roles[i].relation('users');
            allUsers.push(await users.query().select(['name', 'lastname', 'company']).find());
        }
        return allUsers;

    } catch(error: any) {
        return error.message
    }

})