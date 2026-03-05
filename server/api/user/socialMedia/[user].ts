import Parse from "~/parseServer";

export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, 'user');

    try {

        const UserSocialMedia = Parse.Object.extend('UserSocialMedia');
        const querySocialMedia = new Parse.Query(UserSocialMedia);
        querySocialMedia.equalTo('user', {className: "_User", objectId: id, __type: "Pointer"})
        return await querySocialMedia.find();

    } catch(error: any) {
        return error.message
    }

})