export default defineNuxtRouteMiddleware((to, from) => {
    const userStore = useUserStore();
    const {currentUser} = storeToRefs(userStore);
    if (!currentUser.value.id) {
        return navigateTo('/permission-denied')
    }
})