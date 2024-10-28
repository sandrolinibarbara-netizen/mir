import {  defineStore } from 'pinia';
import Parse from "~/parseClient"
export const useUserStore = defineStore('userStore', {
    state: () => ({
        currentUser: {},
        errorMessage: '',
        fullName: '',
        isLogged: false,
        isLoading: false,
        allUsers: {
            users:[],
            total: 0,
        }
    }),

    actions: {
        async login(username:string, password:string) {
            Parse.enableEncryptedUser();
            Parse.secret = 'QUASO';

            try {
                await Parse.User.logIn(username, password);
                const user = Parse.User.current();
                console.log(user)
                const token = user.getSessionToken();
                const [data, userRole] =  await $fetch(`/api/users/${user.id}`, {
                    method: 'post',
                    body: {sessionToken: token}
                });
                this.currentUser.id = user.id;
                this.currentUser.token = token;
                this.currentUser.role = userRole[0].name
                this.isLogged = true;
                await navigateTo('/login/success')
                console.log(this.currentUser)
            } catch(error) {
                this.errorMessage = error.message;
            }
        },
        async logout() {
            try {
                await Parse.User.logOut();
                this.$reset();
            } catch(error) {
                this.errorMessage = error.message;
            }
        },
        clearError() {
            this.errorMessage = "";
        },
        async restoreSession(options = {}) {
            Parse.enableEncryptedUser();
            Parse.secret = 'QUASO';
            const user = Parse.User.current();

            if(user) {
                const token = user.getSessionToken();
                const [data, userRole] =  await $fetch(`/api/users/${user.id}`, {
                    method: 'post',
                    body: {sessionToken: token}
                });
                this.currentUser.id = user.id;
                this.currentUser.token = token;
                this.currentUser.role = userRole[0].name
                this.fullName = user.get('name') + " " + user.get('lastname');
                this.isLogged = true;
                if(options.type) {
                    await this.getAllUsers(options.values[0], options.values[1])
                }
            }
        },
        async getUser(id:string) {
            const [data, userRole] = await $fetch(`/api/users/${id}`, {
                method: 'post',
                body: {sessionToken: this.currentUser.token}
            });
            return [data, userRole];
        },
        getUserFullname() {
            const user = Parse.User.current();
            this.fullName = user.get('name') + " " + user.get('lastname')
        },
        getAllUsers(page:number, itemsPerPage:number) {
            this.isLoading = true;
            try {
                let users;
                $fetch('/api/users/all', {
                    method: 'post',
                    body: {sessionToken: this.currentUser.token}
                }).then((res) => {
                    users = res;
                    const start = (page - 1) * itemsPerPage
                    const end = start + itemsPerPage
                    this.allUsers.users = users.slice(start, end);
                    this.allUsers.total = users.length;
                    this.isLoading = false;
                });
            } catch(error) {
                console.error(error.message)
            }
        }
    }
})