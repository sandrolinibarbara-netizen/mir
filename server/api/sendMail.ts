export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const { sendMail } = useNodeMailer();

    try {
        return sendMail({
            to: 'barbara.sandrolini@gmail.com',
            replyTo: body.email,
            subject: 'Hey MIR, you have a new request!',
            html: "<p>" + body.nameSurname._value + " has written a message to you:<br/>" + body.message._value + "</p>",
        })
    } catch(error: any) {
        return error.message
    }
})