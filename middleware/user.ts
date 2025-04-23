export default defineNuxtRouteMiddleware((to, from) => {
    const userStore = useUserStore();
    const {currentUser, userData} = storeToRefs(userStore);
    if (currentUser.value.id !== to.params.id) {
        return navigateTo('/permission-denied')
    } else if(to.params.instrument && !userData.value.instruments) {
        return navigateTo('/personal-area/profile/' + currentUser.value.id)
    }
})