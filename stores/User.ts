import {  defineStore } from 'pinia';
import Parse from "~/parseClient"

type UserStore = {
    currentUser: User,
    errorMessage: string,
    fullName: string,
    isLogged: boolean,
    isLoading: boolean,
    allUsers: UsersList
}

type User = {
    id?: string,
    token?: string,
    role?: string
}

type UsersList = {
    users: any[],
    total: number
}

type Options = {
    type?: string,
    values?: any[]
}
export const useUserStore = defineStore('userStore', {
    state: ():UserStore => ({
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
                const token = user.getSessionToken();
                const [data, userRole] =  await $fetch(`/api/users/${user.id}`, {
                    method: 'post',
                    body: {sessionToken: token}
                });
                this.currentUser.id = user.id;
                this.currentUser.token = token;
                this.currentUser.role = userRole[0]?.name;
                if(user.get('name') !== undefined) {
                    this.fullName = user.get('name') + " " + user.get('lastname');
                } else if(user.get('company') !== undefined) {
                    this.fullName = user.get('company')
                } else {
                    this.fullName = user.get('username')
                }
                this.isLogged = true;
                await navigateTo('/login/success')
                console.log(this.currentUser)
            } catch(error) {
                this.errorMessage = error.message;
            }
        },
        async signup(username:string, password:string, email:string, privacy:boolean ) {
            if(privacy) {
                Parse.enableEncryptedUser();
                Parse.secret = 'QUASO';

                const user = new Parse.User();
                user.set("username", username);
                user.set("password", password);
                user.set("email", email);
                try {
                    await user.signUp();
                    const loggedUser = Parse.User.current();
                    const token = loggedUser.getSessionToken();
                    this.currentUser.id = loggedUser.id;
                    this.currentUser.token = token;
                    this.fullName = username;
                    this.isLogged = true;
                    await navigateTo('/signup/success')

                } catch (error) {
                    this.errorMessage = error.message;
                }
            } else {
                this.errorMessage = "Privacy policy has to be accepted before proceeding."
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
        async restoreSession(options:Options = {}) {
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
                this.currentUser.role = userRole[0]?.name ;
                if(user.get('name') !== undefined) {
                    this.fullName = user.get('name') + " " + user.get('lastname');
                } else if(user.get('company') !== undefined) {
                    this.fullName = user.get('company')
                } else {
                    this.fullName = user.get('username')
                }
                this.isLogged = true;
                if(options.type && options.values) {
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
            if(user.get('name') !== undefined) {
                this.fullName = user.get('name') + " " + user.get('lastname');
            } else if(user.get('company') !== undefined) {
                this.fullName = user.get('company')
            } else {
                this.fullName = user.get('username')
            }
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