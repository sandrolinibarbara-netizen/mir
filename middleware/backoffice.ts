import Parse from "~/parseClient"

export default defineNuxtRouteMiddleware((to, from) => {
    Parse.enableEncryptedUser();
    Parse.secret = 'QUASO';
    const user = Parse.User.current();

    if(!user) {
        return navigateTo('/permission-denied')
    }


})