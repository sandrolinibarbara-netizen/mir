import { defineStore } from 'pinia';

type RoleList = {
    users: any,
    displayedUser: any,
    displayedInstrument: any,
    displayed: any,
    role: string,
    min: number,
    max: number
    types: string[],
    isLoading: boolean
}
export const useRoleListStore = defineStore('usersStore', {
    state: ():RoleList => ({
        users: [],
        displayedUser: {},
        displayedInstrument: {},
        role: '',
        displayed: [],
        min: 0,
        max: 0,
        types: [],
        isLoading: false
    }),

    actions: {
        async fetch(role:'collectors' | 'constructors' | undefined) {
            this.isLoading = true
            const [users, instruments] = await $fetch(`/api/${role}`);
            this.role = role;
            this.types = [];
            this.min = 0;
            this.max = 0;
            const years = [];
            console.log(instruments)
            for(let i = 0; i < users.length; i++) {
                users[i].instruments = [];
                for(let j = 0; j < instruments.length; j++) {
                    if(instruments[j].owner.objectId === users[i].objectId) {
                        users[i].instruments.push(instruments[j]);
                        if(instruments[j].year) {
                            years.push(instruments[j].year);
                        } else if(instruments[j].yearOfConstruction){
                            years.push(instruments[j].yearOfConstruction)
                        }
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
        },
        async getAllInstrumentsInfos(id:string) {
            this.isLoading = true;
            const instrumentsIds:any[] = [];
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
                this.users[index].socialMedia = await $fetch(`/api/user/socialMedia/${this.users[index].objectId}`);
                this.displayedUser = this.users[index];
                this.isLoading = false;
            } catch(error) {
                console.log(error.message)
                await navigateTo('/');
            }
        },
        startsWith(letter:string) {
            this.displayed = [];
            for(let i= 0; i < this.users.length; i++) {
                if(this.users[i].lastname.slice(0, 1) === letter || this.users[i].company?.slice(0, 1) === letter) {
                    this.displayed.push(this.users[i])
                }
            }
        },
        contains(search:string) {
            this.displayed = [];
            for(let i= 0; i < this.users.length; i++) {
                if(this.users[i].lastname.toLowerCase().includes(search) || this.users[i].company?.toLowerCase().includes(search)) {
                    this.displayed.push(this.users[i])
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
        chooseCollectionType(e:any) {
            this.displayed = [];
            const type = Boolean(Number(e.target.value))
            for(let i= 0; i < this.users.length; i++) {
                if(this.users[i].collectionType === type) {
                    this.displayed.push(this.users[i])
                }
            }
        },
        maxRange(year:number) {
            this.displayed = []
            for(let i= 0; i < this.users.length; i++) {
                for(let j= 0; j < this.users[i].instruments.length; j++) {
                    if(this.users[i].instruments[j].year <= year || this.users[i].instruments[j].yearOfConstruction <= year) {
                        this.displayed.push(this.users[i]);
                        break;
                    }
                }
            }
        },
        resetFilter() {
            this.displayed = this.users;
        }
    },
    persist: {
        storage: piniaPluginPersistedstate.cookies(),
    }
})