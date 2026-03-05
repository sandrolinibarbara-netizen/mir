export default defineNuxtRouteMiddleware(() => {
    const topStore = useTopStore();
    const {instruments} = storeToRefs(topStore);
    if(instruments.value.length === 0) {
        return navigateTo('/');
    }
})
