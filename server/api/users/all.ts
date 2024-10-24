import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const Role = Parse.Object.extend('_Role');
    const query = new Parse.Query(Role);
    query.notEqualTo("name", "Administrator");
    try {
        const roles = await query.find();
        const allUsers = [];
        for(let i = 0; i < roles.length; i++) {
            const roleName = roles[i].get('name')
            const users = roles[i].relation('users');
            const queryUsers = await users.query().select(['name', 'lastname', 'company']).find({json:true});
            for(let j=0; j < queryUsers.length; j++) {
                const id = queryUsers[j].objectId;

                const Sub = Parse.Object.extend('Subscription');
                const querySub = new Parse.Query(Sub)
                querySub.equalTo("user", {className: "_User", objectId: id, __type: "Pointer"});
                queryUsers[j].subActive = await querySub.find({json:true, sessionToken: body.sessionToken});
                if(queryUsers[j].subActive.length === 0) {
                    queryUsers[j].subActive.push({isActive: false})
                }
                const Instrument = Parse.Object.extend('Instrument');
                const queryItem = new Parse.Query(Instrument);
                queryItem.include("status")
                queryItem.equalTo("owner", {className: "_User", objectId: id, __type: "Pointer"});
                queryUsers[j].role = roleName;
                queryUsers[j].instruments = await queryItem.find({json:true});
            }
            allUsers.push(...queryUsers)
        }
        return allUsers;

    } catch(error: any) {
        return error.message
    }

})