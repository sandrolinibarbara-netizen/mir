import {  defineStore } from 'pinia';
import Parse from "~/parseClient"

type UsersList = {
    users: any[],
    isLoading: boolean,
    errorMessage: string
}

type Options = {
    type?: string,
    values?: any[]
}
export const useAllUsersStore = defineStore('allUserStore', {
    state: ():UsersList => ({
        users:[],
        isLoading: false,
        errorMessage: ''
    }),

    actions: {
        clearError() {
            if(this.errorMessage !== '') {
                this.errorMessage = "";
            }
        },
        async fetchAllUsers() {
            this.isLoading = true;
            try {
                const [users, instruments] = await $fetch('/api/users/all');
                for(let i = 0; i < users.length; i++) {
                    users[i].instruments = [];
                    for(let j = 0; j < instruments.length; j++) {
                        if(instruments[j].owner.objectId === users[i].user.objectId) {
                            users[i].instruments.push(instruments[j]);
                        }
                    }
                }
                this.users = users;
                this.isLoading = false;
            } catch(error) {
                console.error(error.message)
            }
        },
    }
})