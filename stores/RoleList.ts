import { defineStore } from 'pinia';

type RoleList = {
    users: any,
    displayed: any,
    role: 'collectors' | 'constructors' | undefined,
    min: number,
    max: number
    types: string[],
    isLoading: boolean
}
export const useRoleListStore = defineStore('usersStore', {
    state: ():RoleList => ({
        users: [],
        role: undefined,
        displayed: [],
        min: 0,
        max: 0,
        types: [],
        isLoading: false
    }),

    actions: {
        async fetch(role:'collectors' | 'constructors' | undefined, typeUser:string) {
            this.isLoading = true
            const [users, instruments] = await $fetch(`/api/${role}/${typeUser}`);
            this.role = role;
            this.types = [];
            this.min = 0;
            this.max = 0;
            const years = [];
            for(let i = 0; i < users.length; i++) {
                users[i].instruments = [];
                for(let j = 0; j < instruments.length; j++) {
                    if(instruments[j].owner.objectId === users[i].objectId) {
                        users[i].instruments.push(instruments[j]);
                        years.push(instruments[j].yearOfConstruction);
                        if(!this.types.includes(instruments[j].type.name)) {
                            this.types.push(instruments[j].type.name)
                        }
                    }
                }
            }
            if(years.length > 0) {
                this.min = Math.min(...years);
                this.max = Math.max(...years);
            }
            this.users = users;
            this.displayed = users;
            this.isLoading = false
            console.log(users, years)
        },
        async getAllInstrumentsPics(id:string) {
            this.isLoading = true;
            const instrumentsIds = [];
            for(let i = 0; i < this.users.length; i++) {
                if(this.users[i].objectId === id) {
                    this.users[i].instruments.forEach(el => instrumentsIds.push(el.objectId));
                }
            }
            try {
                const pics = await $fetch('/api/instruments/media/pics', {
                    method: 'post',
                    body: {instrumentsIds}
                })

                const singleUser = this.users.filter(el => el.objectId === id)[0];
                const index = this.users.indexOf(singleUser);
                this.users[index].instruments.forEach(el => {
                    el.pics = [];
                    if(pics.length > 0) {
                        for (let i = 0; i < pics.length; i++) {
                            if (el.objectId === pics[i].instrument.objectId) {
                                el.pics.push(pics[i])
                            }
                        }
                    }
                })
                this.isLoading = false;
            } catch(error) {
                console.log(error.message)
            }
        },
        startsWith(letter:string, type:'persona'|'company') {
            this.displayed = [];
            for(let i= 0; i < this.users.length; i++) {
                if(type === 'persona') {
                    if(this.users[i].lastname.slice(0, 1) === letter) {
                        this.displayed.push(this.users[i])
                    }
                } else {
                    if(this.users[i].company.slice(0, 1) === letter) {
                        this.displayed.push(this.users[i])
                    }
                }
            }
        },
        contains(search:string, type:'persona'|'company') {
            this.displayed = [];
            for(let i= 0; i < this.users.length; i++) {
                if(type === 'persona') {
                    if(this.users[i].lastname.toLowerCase().includes(search)) {
                        this.displayed.push(this.users[i])
                    }
                } else {
                    if(this.users[i].company.contains(search)) {
                        this.displayed.push(this.users[i])
                    }
                }
            }
        },
        findType(e:any) {
            this.displayed = [];
            const instrumentType = e.target.value;
            for(let i= 0; i < this.users.length; i++) {
                for(let j= 0; j < this.users[i].instruments.length; j++) {
                    if(this.users[i].instruments[j].type.name === instrumentType) {
                        this.displayed.push(this.users[i]);
                        break;
                    }
                }
            }
        },
        maxRange(year:number) {
            this.displayed = []
            for(let i= 0; i < this.users.length; i++) {
                for(let j= 0; j < this.users[i].instruments.length; j++) {
                    if(this.users[i].instruments[j].yearOfConstruction <= year) {
                        this.displayed.push(this.users[i]);
                        break;
                    }
                }
            }
        },
        resetFilter() {
            this.displayed = this.users;
        }
    }
})