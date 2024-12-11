export default defineNuxtRouteMiddleware((to, from) => {
    const userStore = useUserStore();
    const {currentUser} = storeToRefs(userStore);
    if (currentUser.value.id !== to.params.id) {
        return navigateTo('/permission-denied')
    }
})