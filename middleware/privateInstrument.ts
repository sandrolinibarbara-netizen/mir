export default defineNuxtRouteMiddleware(() => {
    const userStore = useUserStore();
    const {currentUser} = storeToRefs(userStore);
    if(!currentUser.value.role) {
        return navigateTo('/archive-denied');
    }
})
