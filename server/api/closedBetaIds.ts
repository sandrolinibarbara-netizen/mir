import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const {closedBetaID} = await readBody(event);
    const ClosedBetaIds = Parse.Object.extend('ClosedBetaIDs');
    const query = new Parse.Query(ClosedBetaIds);
    try {
        const ids = await query.find();
        const matchingIds = ids.filter(el => el.get('closedBetaID') === closedBetaID);
        return matchingIds.length > 0;

    } catch(error: any) {
        return error.message
    }

})