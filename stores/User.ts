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

type Subscription = {
    name?: string,
    surname?: string,
    company?: string,
    birthday: Date | string,
    vat: string,
    fiscalCode?: string,
    phone: string,
    email?: string,
    city: string,
    country: string,
    plan: number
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
            if(this.errorMessage !== '') {
                this.errorMessage = "";
            }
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
        },
        async subscribe(infos:Subscription) {
            if(infos.plan === 0) {
                this.errorMessage = 'Please select a subscription plan';
                return;
            }

            if((infos.name !== '' && infos.company !== '') || (infos.surname !== '' && infos.company !== '')) {
                this.errorMessage = 'Please choose either an individual person name/surname or a company name';
                return;
            }

            if((infos.name !== '' && infos.surname === '') || (infos.surname !== '' && infos.name === '')) {
                this.errorMessage = 'If you are subscribing as an individual, both name and surname are required';
                return;
            }

            if((infos.name === '' && infos.surname === '' && infos.company === '') || infos.birthday === '' || infos.vat === '' || infos.phone === '' || infos.city === '' || infos.country === '') {
                this.errorMessage = 'Please fill in all the required fields';
                return;
            }

            let roleName;

            switch(infos.plan) {
                case 1:
                    roleName = 'SimpleUser';
                    break;
                case 2:
                    roleName = 'Constructor';
                    break;
                case 3:
                    roleName = 'Collector';
                    break;
            }

            Parse.enableEncryptedUser();
            Parse.secret = 'QUASO';
            const user = Parse.User.current();

            const Role = Parse.Object.extend('_Role');
            const query = new Parse.Query(Role);
            query.equalTo('name', 'Administrator');
            const adminRole = await query.first();
            const admins = adminRole.relation("users");
            const res = await admins.query().find();
            const acl = new Parse.ACL();
            for(let i = 0; i < res.length; i++) {
                acl.setReadAccess(res[i].id, true);
                acl.setWriteAccess(res[i].id, true);
            }
            acl.setReadAccess(this.currentUser.id, true);
            acl.setWriteAccess(this.currentUser.id, true);

            user.setACL(acl);
            await user.save();

            const Sub = Parse.Object.extend('Subscription');
            const sub = new Sub();
            sub.set('type', roleName);
            sub.set('user', user);
            sub.set('isActive', false);
            sub.setACL(acl);

            await sub.save();

            if(infos.name !== '') {
                user.set('name', infos.name);
                user.set('lastname', infos.surname)
            }

            if(infos.company !== '') {
                user.set('company', infos.company)
            }

            user.set('birthday', infos.birthday);
            user.set('vat', infos.vat);
            user.set('phone', infos.phone);
            user.set('city', infos.city);
            user.set('country', infos.country);

            if(infos.fiscalCode) {
                user.set('fiscalCode', infos.fiscalCode)
            }

            if(infos.email) {
                user.set('contactMail', infos.email)
            }

            const Status = Parse.Object.extend('UserStatus');
            const queryStatus = new Parse.Query(Status);
            queryStatus.equalTo('name', 'pending');
            const pending = await queryStatus.first();
            user.set('status', pending);
            console.log(pending)

            await user.save();

            await navigateTo('/')
        }
    }
})