import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const typeConstructor = getRouterParam(event, 'constructors')
    const Role = Parse.Object.extend('_Role');
    const query = new Parse.Query(Role);
    query.equalTo("name", "Constructor");

    const Instrument = Parse.Object.extend('Instrument');
    const queryInstrument = new Parse.Query(Instrument);
    queryInstrument.include("type");
    queryInstrument.include("status");
    queryInstrument.equalTo("status", {className: "InstrumentStatus", objectId: 'zpgMOJ8CXD', __type: "Pointer"})
    try {
        const roles = await query.find();
        let constructorsRole = roles[0].relation('users');
        const data = await constructorsRole.query().select(['name', 'lastname', 'company', 'avatar', 'bio', 'phone', 'city', 'contactMail', 'country']).find();
        let users;

        if(typeConstructor === 'persona') {
            users = data.filter(el => el.has("name"));
        } else if (typeConstructor === 'company') {
            users = data.filter(el => el.has("company"));
        }

        const constructorsIds = users.map(el => el.id);
        queryInstrument.containedIn("owner", constructorsIds.map(id => {
            return {className: "_User", objectId: id, __type: "Pointer"}
        }));
        const instruments = await queryInstrument.find()
        return await Promise.all([users, instruments]);

    } catch(error: any) {
        return error.message
    }

})