import {  defineStore } from 'pinia';
import Parse from "~/parseClient"
export const useUserStore = defineStore('userStore', {
    state: () => ({
        currentUser: {},
        errorMessage: ''
    }),

    actions: {
        async login(username:string, password:string) {
            Parse.enableEncryptedUser();
            Parse.secret = 'QUASO';

            try {
                await Parse.User.logIn(username, password);
                const user = Parse.User.current();
                const token = user.getSessionToken();
                this.currentUser.id = user.id;
                this.currentUser.token = token;
                await navigateTo('/login/success')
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
        restoreSession() {
            Parse.enableEncryptedUser();
            Parse.secret = 'QUASO';
            const user = Parse.User.current();
            if(user) {
                const token = user.getSessionToken();
                this.currentUser.id = user.id;
                this.currentUser.token = token;
                return {
                    name: user.get('name'),
                    surname: user.get('lastname')
                }
            } else {
                return false
            }
        },
        getUser() {
            const user = Parse.User.current();
            return {
                name: user.get('name'),
                surname: user.get('lastname')
            }
        }
    }
})