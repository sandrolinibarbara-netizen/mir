import Parse from "~/parse";

export default defineEventHandler(async (event) => {

    const typeConstructor = getRouterParam(event, 'constructors')
    const Role = Parse.Object.extend('_Role');
    const query = new Parse.Query(Role);
    query.equalTo("name", "Constructor");
    try {
        const roles = await query.find();
        let constructors = roles[0].relation('users');
        const data = await constructors.query().find();
        const instruments = [];
        const years = [];
        if(typeConstructor === 'persona') {
            const constructors = data.filter(el => el.has("name"));
            for(let i = 0; i < constructors.length; i++) {
                const Instrument = Parse.Object.extend('Instrument');
                const queryItem = new Parse.Query(Instrument);
                const id = constructors[i].id;
                queryItem.equalTo("owner", {className: "_User", objectId: id, __type: "Pointer"})
                const results = await queryItem.find();
                console.log(results)
                if(results.length > 0) {
                    for(let j = 0; j < results.length; j++) {
                        const year = results[j].get('yearOfConstruction')
                        constructors[i].add('instruments', year)
                        years.push(year);
                    }
                }
        }
            years.sort((a, b) => a-b);
            return await Promise.all([constructors, instruments, years]);

        } else if(typeConstructor === 'company') {
            const constructors = data.filter(el => el.has("company"));
            for(let i = 0; i < constructors.length; i++) {
                const Instrument = Parse.Object.extend('Instrument');
                const queryItem = new Parse.Query(Instrument);
                const id = constructors[i].id
                queryItem.equalTo("owner", {className: "_User", objectId: id, __type: "Pointer"})
                const results = await queryItem.find();
                if(results.length > 0) {
                    for(let j = 0; j < results.length; j++) {
                        const year = results[j].get('yearOfConstruction')
                        years.push(year);
                        console.log(year)
                    }
                }
                instruments.push(results);
            }
            years.sort((a, b) => a-b);
            return await Promise.all([constructors, instruments, years]);
        }

    } catch(error: any) {
        return error.message
    }

})