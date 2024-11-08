import Parse from "~/parseServer";

export default defineEventHandler(async () => {
    const Sub = Parse.Object.extend('Subscription');
    const querySub = new Parse.Query(Sub)
    querySub.include("user");
    querySub.include("userStatus");

    try {
        const users = await querySub.find();
        const Instrument = Parse.Object.extend('Instrument');
        const queryItem = new Parse.Query(Instrument);
        queryItem.include("status");
        queryItem.include('type');
        const instruments = await queryItem.find();

        return await Promise.all([users, instruments]);

    } catch(error: any) {
        return error.message
    }

})