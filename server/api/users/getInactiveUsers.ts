import Parse from "~/parseServer";
import {status} from "~/composables/statusIds";

export default defineEventHandler(async (e) => {
    const {sessionToken, userStatus, page, limit, getTotal} = await readBody(e)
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
            return await query.count({sessionToken});
        } else {
            const Instrument = Parse.Object.extend('Instrument');
            const queryInstrument = new Parse.Query(Instrument);
            queryInstrument.include('status');
            queryInstrument.include('type');
            queryInstrument.include('owner');

            const UserSocialMedia = Parse.Object.extend('UserSocialMedia');
            const querySocialMedia = new Parse.Query(UserSocialMedia);
            querySocialMedia.include('user');

            const users = await query.find({sessionToken, json:true});

            const userIds = users.map(el => el.user.objectId);
            queryInstrument.containedIn("owner", userIds.map(id => {
                return {className: "_User", objectId: id, __type: "Pointer"}
            }));
            querySocialMedia.containedIn("user", userIds.map(id => {
                return {className: "_User", objectId: id, __type: "Pointer"}
            }));

            const instruments = await queryInstrument.find({json:true});
            const socialMedia = await querySocialMedia.find({json:true});
            return await Promise.all([users, instruments, socialMedia]);
        }

    } catch(error: any) {
        return error.message
    }

})