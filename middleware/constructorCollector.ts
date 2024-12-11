export default defineNuxtRouteMiddleware((to, from) => {
    const userStore = useUserStore();
    const {currentUser} = storeToRefs(userStore);
    if (currentUser.value.role !== 'Constructor' && currentUser.value.role !== 'Constructor') {
        return navigateTo('/permission-denied')
    }
})