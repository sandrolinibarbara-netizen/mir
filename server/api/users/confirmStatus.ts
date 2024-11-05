import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const statusIds = {
        'Approved' : 'DcjaICb0SA',
        'Rejected' : 'xxvTye2DHp',
        'Pending' : 'UkoGsHEFwi'
    }
    const body = await readBody(event)
    const Sub = Parse.Object.extend('Subscription');
    const query = new Parse.Query(Sub);
    query.include('user');
    query.equalTo('user', {className: "_User", objectId: body.userId, __type: "Pointer"})
    try {
        const sub = await query.find({sessionToken: body.sessionToken, useMasterKey:true});
        sub[0].set('userStatus', {className: "UserStatus", objectId: statusIds[body.status], __type: "Pointer"});
        sub[0].save();
        console.log(sub)
        return sub;
    } catch(error: any) {
        return error.message
    }

})