import Parse from "~/parseServer";

export default defineEventHandler(async () => {

    const Role = Parse.Object.extend('_Role');
    const query = new Parse.Query(Role);
    query.notEqualTo("name", "Administrator");
    try {
        const roles = await query.find();
        const allUsers = [];
        for(let i = 0; i < roles.length; i++) {
            const roleName = roles[i].get('name')
            const users = roles[i].relation('users');
            const queryUsers = await users.query().select(['name', 'lastname', 'company']).find();
            for(let j=0; j < queryUsers.length; j++) {
                queryUsers[j].add('role', roleName)
            }
            allUsers.push(...queryUsers)
        }
        return allUsers;

    } catch(error: any) {
        return error.message
    }

})