import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {

    const typeCollector = getRouterParam(event, 'collectors')
    const Role = Parse.Object.extend('_Role');
    const query = new Parse.Query(Role);
    query.equalTo("name", "Collector");
    try {
        const roles = await query.find();
        let collectors = roles[0].relation('users');
        const data = await collectors.query().select(['name', 'lastname', 'company']).find();
        const instruments = [];
        if(typeCollector === 'persona') {
            const collectors = data.filter(el => el.has("name"));
            for(let i = 0; i < collectors.length; i++) {
                const Instrument = Parse.Object.extend('Instrument');
                const queryItem = new Parse.Query(Instrument);
                const id = collectors[i].id;
                queryItem.include("instrumentType")
                queryItem.equalTo("owner", {className: "_User", objectId: id, __type: "Pointer"});
                query.include("owner")
                const results = await queryItem.find();
                instruments.push(results)
            }
            return await Promise.all([collectors, instruments]);

        } else if(typeCollector === 'company') {
            const collectors = data.filter(el => el.has("company"));
            for(let i = 0; i < collectors.length; i++) {
                const Instrument = Parse.Object.extend('Instrument');
                const queryItem = new Parse.Query(Instrument);
                const id = collectors[i].id;
                queryItem.include("instrumentType")
                queryItem.equalTo("owner", {className: "_User", objectId: id, __type: "Pointer"});
                query.include("owner")
                const results = await queryItem.find();
                instruments.push(results)
            }
            return await Promise.all([collectors, instruments]);
        }

    } catch(error: any) {
        return error.message
    }

})