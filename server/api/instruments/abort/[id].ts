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
        const instrument = await query.first();
        instrument.set('deletionRequest', false);
        instrument.set('deletionMessage', null);
        await instrument.save(null, {sessionToken: body.sessionToken});

        return sendMail({
            to: 'barbara.sandrolini@gmail.com',
            subject: 'Hey MIR, a deletion request has been withdrawn',
            html: `<p>${body.user} has withdrawn the deletion request for
            <em>${body.instrument}</em></p>`,
        })
    } catch(error: any) {
        return error.message
    }

})