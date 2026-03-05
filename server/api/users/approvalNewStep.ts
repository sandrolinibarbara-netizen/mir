import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const { sendMail } = useNodeMailer();

    const subject = body.action === 'Approval'
        ? `MIR approved ${body.instrument}!`
        : 'New edit request from MIR'
    const message = body.action === 'Approval'
        ? `Congratulations! ${body.instrument} has been approved. You may now proceed to publish it.`
        : `MIR has forwarded an edit request for ${body.instrument}: ${body.request}`

    const User = Parse.Object.extend('_User');
    const query = new Parse.Query(User);
    query.equalTo('objectId', body.userId)
    try {
        const user = await query.first({sessionToken: body.sessionToken, useMasterKey:true});
        const email = user.get('email');
        return sendMail({ subject: subject, text: message, to: email })
    } catch(error: any) {
        return error.message
    }
})