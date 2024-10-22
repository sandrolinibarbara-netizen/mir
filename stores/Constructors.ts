import {  defineStore } from 'pinia';

type Constructors = {
    constructors: any,
    displayed: any,
    min: number,
    max: number
    types: string[],
    isLoading: boolean
}
export const useConstructorsStore = defineStore('constructorsStore', {
    state: ():Constructors => ({
        constructors: [],
        displayed: [],
        min: 0,
        max: 0,
        types: [],
        isLoading: false
    }),

    actions: {
        async fetchConstructors(typeUser:string) {
            this.isLoading = true
            const data = await $fetch(`/api/constructors/${typeUser}`)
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
            this.constructors = data;
            this.displayed = data;
            this.isLoading = false
            console.log(this.constructors)
        },
        startsWith(letter:string, type:'persona'|'company') {
            this.displayed = [[]]
            for(let i= 0; i < this.constructors[0].length; i++) {
                if(type === 'persona') {
                    if(this.constructors[0][i].lastname.slice(0, 1) === letter) {
                        this.displayed[0].push(this.constructors[0][i])
                    }
                } else {
                    if(this.constructors[0][i].company.slice(0, 1) === letter) {
                        this.displayed[0].push(this.constructors[0][i])
                    }
                }
            }
        },
        contains(search:string, type:'persona'|'company') {
            this.displayed = [[]];
            for(let i= 0; i < this.constructors[0].length; i++) {
                if(type === 'persona') {
                    if(this.constructors[0][i].lastname.toLowerCase().includes(search)) {
                        this.displayed[0].push(this.constructors[0][i])
                    }
                } else {
                    if(this.constructors[0][i].company.contains(search)) {
                        this.displayed[0].push(this.constructors[0][i])
                    }
                }
            }
        },
        findType(e:any) {
            this.displayed = [[]];
            const instrumentType = e.target.value;
            for(let i= 0; i < this.constructors[0].length; i++) {
                for(let j= 0; j < this.constructors[0][i].instruments.length; j++) {
                    if(this.constructors[0][i].instruments[j].instrumentType.name === instrumentType) {
                        this.displayed[0].push(this.constructors[0][i]);
                        break;
                    }
                }
            }
        },

        maxRange(year:number) {
            this.displayed = [[]]
            for(let i= 0; i < this.constructors[0].length; i++) {
                for(let j= 0; j < this.constructors[0][i].instruments.length; j++) {
                    if(this.constructors[0][i].instruments[j].yearOfConstruction <= year) {
                        this.displayed[0].push(this.constructors[0][i]);
                        break;
                    }
                }
            }
        }
    }
})