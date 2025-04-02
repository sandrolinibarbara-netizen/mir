import Parse from "~/parseServer";
import {status} from "~/composables/statusIds";
export default defineEventHandler(async () => {
    const Sub = Parse.Object.extend('Subscription');
    const querySub = new Parse.Query(Sub)
    querySub.include("user");
    querySub.include("userStatus");

    try {
        const users = await querySub.find();
        // sub validity check
        // const now = new Date();
        //
        // const expiredSubs = users.filter(el => el.get('endDate') <= now && el.get('isActive') === true)
        // if(expiredSubs.length > 0) {
        //     expiredSubs.forEach(el => {
        //         el.set("isActive", false);
        //         el.set("userStatus", {className: "UserStatus", objectId: status.user.expired, __type: "Pointer"})
        //     })
        //     await Parse.Object.saveAll(expiredSubs);
        // }
        const Instrument = Parse.Object.extend('Instrument');
        const queryItem = new Parse.Query(Instrument);
        queryItem.include("status");
        queryItem.include('type');
        const instruments = await queryItem.find();
        const UserSocialMedia = Parse.Object.extend('UserSocialMedia');
        const querySocialMedia = new Parse.Query(UserSocialMedia);
        querySocialMedia.include('user');
        const socialMedia = await querySocialMedia.find();

        return await Promise.all([users, instruments, socialMedia]);

    } catch(error: any) {
        return error.message
    }

})