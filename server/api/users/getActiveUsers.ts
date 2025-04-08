import Parse from "~/parseServer";
import {status} from "~/composables/statusIds";

export default defineEventHandler(async (e) => {
    const Sub = Parse.Object.extend('Subscription');
    const query = new Parse.Query(Sub);
    query.include('user');
    query.include('userStatus');
    query.descending('updatedAt');
    query.equalTo("userStatus", {className: "UserStatus", objectId: status.user.active, __type: "Pointer"});

    try {

        return await query.find();

    } catch(error: any) {
        return error.message
    }

})