import {  defineStore } from 'pinia';

export const useUserStore = defineStore('userStore', {
    state: () => ({
        currentUser: {}
    }),

    actions: {
        login(userId) {
            this.currentUser.id = userId
        },

    }
})