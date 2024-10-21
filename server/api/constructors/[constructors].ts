import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const typeConstructor = getRouterParam(event, 'constructors')
    const Role = Parse.Object.extend('_Role');
    const query = new Parse.Query(Role);
    query.equalTo("name", "Constructor");
    try {
        const roles = await query.find();
        let constructors = roles[0].relation('users');
        const data = await constructors.query().select(['name', 'lastname', 'company']).find();
        const instruments = [];
        if(typeConstructor === 'persona') {
            const constructors = data.filter(el => el.has("name"));
            for(let i = 0; i < constructors.length; i++) {
                const Instrument = Parse.Object.extend('Instrument');
                const queryItem = new Parse.Query(Instrument);
                const id = constructors[i].id;
                queryItem.include("instrumentType")
                queryItem.equalTo("owner", {className: "_User", objectId: id, __type: "Pointer"});
                query.include("owner")
                const results = await queryItem.find();
                instruments.push(results)
        }
            return await Promise.all([constructors, instruments]);

        } else if(typeConstructor === 'company') {
            const constructors = data.filter(el => el.has("company"));
            for(let i = 0; i < constructors.length; i++) {
                const Instrument = Parse.Object.extend('Instrument');
                const queryItem = new Parse.Query(Instrument);
                const id = constructors[i].id;
                queryItem.include("instrumentType")
                queryItem.equalTo("owner", {className: "_User", objectId: id, __type: "Pointer"});
                query.include("owner")
                const results = await queryItem.find();
                instruments.push(results)
            }
            return await Promise.all([constructors, instruments]);
        }

    } catch(error: any) {
        return error.message
    }

})