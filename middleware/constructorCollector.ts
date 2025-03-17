export default defineNuxtRouteMiddleware((to, from) => {
    const userStore = useUserStore();
    const {currentUser} = storeToRefs(userStore);
    if (currentUser.value.role !== 'Constructor' && currentUser.value.role !== 'Collector') {
        return navigateTo('/permission-denied')
    }
})