export default defineNuxtRouteMiddleware((to, from) => {
    const userStore = useUserStore();
    const {currentUser} = storeToRefs(userStore);
    const roleStore = useRoleListStore();
    const {users} = storeToRefs(roleStore);
    if(!currentUser.value.role) {
        return navigateTo('/archive-denied');
    } else {
        if(users.value.length === 0 && (to.query.type !== 'collectors' && to.query.type !== 'constructors')) {
            return navigateTo('/');
        }
    }
})
