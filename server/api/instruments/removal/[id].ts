import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const id = getRouterParam(event, 'id');
    const body = await readBody(event);
    const { sendMail } = useNodeMailer();

    const Instrument = Parse.Object.extend('Instrument');
    const query = new Parse.Query(Instrument);
    query.include("owner");
    query.equalTo("objectId", id);
    try {
        const instrument = await query.first({sessionToken: body.sessionToken});
        instrument.set('deletionRequest', true);
        instrument.set('deletionMessage', body.message);
        await instrument.save(null, {sessionToken: body.sessionToken});

        return sendMail({
            to: 'barbara.sandrolini@gmail.com',
            subject: 'Hey MIR, you have a deletion request',
            html: `<p>${body.user} would like to remove
            <em>${body.instrument}</em>
            from the archive. Here's the reason of the request: ${body.message}</p>`,
        })
    } catch(error: any) {
        return error.message
    }

})