import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const User = Parse.Object.extend('_User');
    const query = new Parse.Query(User);

    try {
        const users = await query.find({json: true});
        const allUsers = [];

            for(let j=0; j < users.length; j++) {
                const id = users[j].objectId;

                const Sub = Parse.Object.extend('Subscription');
                const querySub = new Parse.Query(Sub)
                querySub.equalTo("user", {className: "_User", objectId: id, __type: "Pointer"});
                users[j].subActive = await querySub.find({json:true, sessionToken: body.sessionToken});
                if(users[j].subActive.length === 0) {
                    users[j].subActive.push({isActive: false})
                }
                const Instrument = Parse.Object.extend('Instrument');
                const queryItem = new Parse.Query(Instrument);
                queryItem.include("status")
                queryItem.equalTo("owner", {className: "_User", objectId: id, __type: "Pointer"});
                users[j].instruments = await queryItem.find({json:true});
            }
            allUsers.push(...users)

        return allUsers;

    } catch(error: any) {
        return error.message
    }

})