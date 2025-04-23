export default defineNuxtRouteMiddleware((to, from) => {
    const userStore = useUserStore();
    const {currentUser} = storeToRefs(userStore);
    const allUsersStore = useAllUsersStore();
    const {users} = storeToRefs(allUsersStore)
    if (currentUser.value.role !== 'Admin') {
        return navigateTo('/permission-denied')
    } else {
        if(users.value.active.infos.length === 0 && (to.path !== '/personal-area/users' && to.path !== '/personal-area/instruments-requests')) {
            return navigateTo('/personal-area/users')
        }
    }
})