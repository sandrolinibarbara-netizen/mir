import Parse from "~/parseServer";
import {status} from "~/composables/statusIds";

export default defineEventHandler(async (event) => {
    const body = await readBody(event);
    const { sendMail } = useNodeMailer();
    const statusIds = {
        'Approved' : status.user.approved,
        'Rejected' : status.user.rejected,
        'Pending' : status.user.pending
    }

    const message = body.status === 'Approved'
                                ? 'Congratulations! Your subscription request has been approved by MIR. You can now proceed to purchase the plan you selected. See you soon!'
                                : 'Unfortunately your subscription has been rejected. Please contact us at xxxxxxx@gmail.com so we can sort out what went wrong.'
    const Sub = Parse.Object.extend('Subscription');
    const query = new Parse.Query(Sub);
    query.include('user');
    query.equalTo('user', {className: "_User", objectId: body.userId, __type: "Pointer"})
    try {
        const sub = await query.find({sessionToken: body.sessionToken, useMasterKey:true});
        sub[0].set('userStatus', {className: "UserStatus", objectId: statusIds[body.status], __type: "Pointer"});
        sub[0].save(null, {sessionToken: body.sessionToken});
        const user = sub[0].get('user');
        const email = user.get('email');
        return sendMail({ subject: 'MIR subscription request', text: message, to: email })
    } catch(error: any) {
        return error.message
    }

})