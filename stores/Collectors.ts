import {  defineStore } from 'pinia';

type Collectors = {
    collectors: any,
    displayed: any,
    min: number,
    max: number
    types: string[],
    isLoading: boolean
}
export const useCollectorsStore = defineStore('collectorsStore', {
    state: ():Collectors => ({
        collectors: [],
        displayed: [],
        min: 0,
        max: 0,
        types: [],
        isLoading: false
    }),

    actions: {
        async fetchCollectors(typeUser:string) {
            this.isLoading = true
            const data = await $fetch(`/api/collectors/${typeUser}`)
            const years = [];
            for(let i = 0; i < data[1].length; i++) {
                data[0][i].instruments = data[1][i];
                for(let j = 0; j < data[1][i].length; j++) {
                    if(years.filter(el => el === data[1][i][j].yearOfConstruction).length === 0) {
                        years.push(data[1][i][j].yearOfConstruction)
                    }
                    if(this.types.filter(el => el === data[1][i][j].instrumentType.name).length === 0) {
                        this.types.push(data[1][i][j].instrumentType.name)
                    }
                }
            }
            if(years.length > 0) {
                this.min = Math.min(...years);
                this.max = Math.max(...years);
            }
            data.pop();
            this.collectors = data;
            this.displayed = data;
            this.isLoading = false
        }
    }
})