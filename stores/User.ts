import {  defineStore } from 'pinia';
import Parse from "~/parseClient"
export const useUserStore = defineStore('userStore', {
    state: () => ({
        currentUser: {},
        errorMessage: '',
        fullName: '',
        isLogged: false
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
                this.isLogged = true;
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
                this.fullName = user.get('name') + " " + user.get('lastname');
                this.isLogged = true;
            }
        },
        getUser() {
            const user = Parse.User.current();
            this.fullName = user.get('name') + " " + user.get('lastname')
        }
    }
})