import Parse from "~/parseServer";

export default defineEventHandler(async () => {
    const Sub = Parse.Object.extend('Subscription');
    const querySub = new Parse.Query(Sub)
    querySub.include("user");
    querySub.include("userStatus");

    try {
        const users = await querySub.find();
        // sub validity check
        const now = new Date()
        const expiredSubs = users.filter(el => el.get('endDate') <= now && el.get('isActive') === true)
        if(expiredSubs.length > 0) {
            expiredSubs.forEach(el => {
                el.set("isActive", false);
                el.set("userStatus", {className: "UserStatus", objectId: 'DcjaICb0SA', __type: "Pointer"})
                for(let i = 0; i < users.length; i++) {
                    if(el.id === users[i].objectId) {
                        users[i].set("isActive", false);
                        users[i].set("userStatus", {className: "UserStatus", objectId: '8iPJOBYPfY', __type: "Pointer"})
                    }
                }
            })
            await Parse.Object.saveAll(expiredSubs);
        }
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