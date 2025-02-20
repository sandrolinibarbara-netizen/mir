import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const id = getRouterParam(event, 'id');
    const { sendMail } = useNodeMailer();

    const Instrument = Parse.Object.extend('Instrument');
    const query = new Parse.Query(Instrument);
    query.include("owner");
    query.equalTo("objectId", id);
    try {
        const instrument = await query.first();
        instrument.set('deletionRequest', false);
        instrument.set('deletionMessage', null);
        await instrument.save();

        return sendMail({
            to: 'barbara.sandrolini@gmail.com',
            subject: 'Hey MIR, a deletion request has been withdrawn',
            text: 'Quaso has withdrawn the deletion request.'
            // html: `<p>${instrument.owner.get('name') + " " + instrument.owner.get('lastname')} would like to remove
            // <em>${instrument.get('name') + ", " + instrument.get('year') ?? instrument.get('yearOfConstruction')}</em>
            // from the archive. Here's the reason of the request: ${body.message._value}</p>`,
        })
    } catch(error: any) {
        return error.message
    }

})