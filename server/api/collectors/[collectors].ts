import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const typeCollector = getRouterParam(event, 'collectors')
    const Role = Parse.Object.extend('_Role');
    const query = new Parse.Query(Role);
    query.equalTo("name", "Collector");

    const Instrument = Parse.Object.extend('Instrument');
    const queryInstrument = new Parse.Query(Instrument);
    queryInstrument.include("type");
    queryInstrument.include("status");
    queryInstrument.equalTo("status", {className: "InstrumentStatus", objectId: 'zpgMOJ8CXD', __type: "Pointer"})
    try {
        const roles = await query.find();
        let collectorsRole = roles[0].relation('users');
        const data = await collectorsRole.query().select(['name', 'lastname', 'company', 'avatar', 'bio', 'phone', 'city', 'contactMail', 'country']).find();
        let users;

        if(typeCollector === 'persona') {
            users = data.filter(el => el.has("name"));
        } else if (typeCollector === 'company') {
            users = data.filter(el => el.has("company"));
        }

        const collectorsIds = users.map(el => el.id);
        queryInstrument.containedIn("owner", collectorsIds.map(id => {
            return {className: "_User", objectId: id, __type: "Pointer"}
        }));
        const instruments = await queryInstrument.find()
        return await Promise.all([users, instruments]);

    } catch(error: any) {
        return error.message
    }

})