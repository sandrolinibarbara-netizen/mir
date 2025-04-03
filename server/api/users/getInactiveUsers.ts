import Parse from "~/parseServer";
import {status} from "~/composables/statusIds";

export default defineEventHandler(async (e) => {
    const {userStatus, page, limit, getTotal} = await readBody(e)
    const Sub = Parse.Object.extend('Subscription');
    const query = new Parse.Query(Sub);
    query.include('user');
    query.include('userStatus');
    query.descending('updatedAt');
    if(!getTotal){
        query.limit(limit);
        query.skip(page * limit);
    }

    try {
        let userStatusIds = [];
        if(userStatus === 'pending') {
            userStatusIds = [status.user.approved, status.user.pending, status.user.rejected];
        } else {
            userStatusIds = [status.user.expired, status.user.disabled, status.user.deleted];
        }
        query.containedIn("userStatus", userStatusIds.map(id => {
            return {className: "UserStatus", objectId: id, __type: "Pointer"}
        }));
        if(getTotal) {
            return await query.count();
        } else {
            return await query.find({json:true})
        }

    } catch(error: any) {
        return error.message
    }

})