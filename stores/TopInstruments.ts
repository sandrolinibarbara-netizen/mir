import { defineStore } from "pinia";

export const useTopStore = defineStore('topStore', {
    state: () => ({
        instruments: [],
        isLoading: false
    }),
    actions: {
        async fetch() {
            this.isLoading = true
            try {
                this.instruments = await $fetch('/api/instruments/top');
                this.isLoading = false;
            } catch(error) {
                console.log(error.message);
                this.isLoading = false;
            }
        }
    },
    persist: {
        storage: piniaPluginPersistedstate.cookies(),
    }
})