import { defineStore } from 'pinia';
import {status} from "~/composables/statusIds";

type UsersList = {
    users: {
        active: {
            infos: any[],
            hasMore: boolean
        },
        pending: {
            infos: any[],
            total: number | null
        },
        canceled: {
            infos: any[],
            total: number | null
        }
    },
    displayedActiveUsers: any[],
    displayedPendingUsers: any[],
    displayedCanceledUsers: any[],
    isLoading: boolean,
    errorMessage: string,

}
export const useAllUsersStore = defineStore('allUserStore', {
    state: ():UsersList => ({
        users: {
            active: {
                infos: [],
                hasMore: false
            },
            pending: {
                infos: [],
                total: null
            },
            canceled: {
                infos: [],
                total: null
            }
        },
        displayedActiveUsers: [],
        displayedPendingUsers: [],
        displayedCanceledUsers: [],
        isLoading: false,
        errorMessage: '',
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
                const [users, instruments, socialMedia] = await $fetch('/api/users/all');
                for(let i = 0; i < users.length; i++) {
                    users[i].userInfo = Object.assign({}, users[i].user);
                    users[i].instruments = [];
                    for(let j = 0; j < instruments.length; j++) {
                        if(instruments[j].owner?.objectId === users[i].user?.objectId) {
                            users[i].instruments.push(instruments[j]);
                        }
                    }

                    users[i].socialMedia = [];
                    for(let j = 0; j < socialMedia.length; j++) {
                        if(socialMedia[j].user?.objectId === users[i].user?.objectId) {
                            users[i].socialMedia.push(socialMedia[j]);
                        }
                    }
                }
                const finalUsers = users.filter(el => el.userInfo.name)
                this.users = finalUsers;
                console.log(finalUsers)
                this.isLoading = false;
            } catch(error) {
                console.error(error.message)
            }
        },
        updateInstrumentStatus(userId:string, instrumentId:string, statusName:string) {
            const singleUser = this.users.filter(el => el.user.objectId === userId)[0];
            const index = this.users.indexOf(singleUser);
            const singleInstrument = this.users[index].instruments.filter(el => el.objectId === instrumentId)[0];
            const indexInstrument = this.users[index].instruments.indexOf(singleInstrument);
            this.users[index].instruments[indexInstrument].status.name = statusName;
            switch (statusName) {
                case 'Pending':
                    this.users[index].instruments[indexInstrument].status.objectId = status.instrument.pending;
                    break;
                case 'Approved':
                    this.users[index].instruments[indexInstrument].status.objectId = status.instrument.approved;
                    break;
                case 'Published':
                    this.users[index].instruments[indexInstrument].status.objectId = status.instrument.published;
                    break;
            }
        },
        storeInstrumentMedia(userId:string, instrumentId:string, media:any) {
            const singleUser = this.users.filter(el => el.user.objectId === userId)[0];
            const index = this.users.indexOf(singleUser);
            const singleInstrument = this.users[index].instruments.filter(el => el.objectId === instrumentId)[0];
            const indexInstrument = this.users[index].instruments.indexOf(singleInstrument);
            this.users[index].instruments[indexInstrument].media = media;
        },
        storeApprovalProcess(userId:string, instrumentId:string, process:any) {
            const singleUser = this.users.filter(el => el.user.objectId === userId)[0];
            const index = this.users.indexOf(singleUser);
            const singleInstrument = this.users[index].instruments.filter(el => el.objectId === instrumentId)[0];
            const indexInstrument = this.users[index].instruments.indexOf(singleInstrument);
            this.users[index].instruments[indexInstrument].process = process;
        },
        async getUserSubs(id:string) {
            this.isLoading = true;
            const singleUser = this.users.filter(el => el.user.objectId === id)[0];
            const index = this.users.indexOf(singleUser);
            console.log(singleUser)
            try {
                const {subscriptions} = await $fetch('/api/subscription/getAllSubs', {
                    method: 'POST',
                    body: {customerId: singleUser.user.stripeID}
                });
                console.log(subscriptions)
                this.users[index].subs = subscriptions.data;
                this.isLoading = false;
            } catch(error) {
                this.errorMessage = error.message;
                console.log(error.message)
            }
        },
        // async getOldSubs(id:string) {
        //     this.isLoading = true;
        //     try {
        //         const oldSubs = await $fetch(`/api/user/oldSubs/${id}`);
        //         oldSubs.forEach(el => {
        //             el.status = 'Expired'
        //         });
        //         const singleUser = this.users.filter(el => el.user.objectId === id)[0];
        //         const index = this.users.indexOf(singleUser);
        //         this.users[index].subs = [{startDate: singleUser.startDate, endDate: singleUser.endDate, type: singleUser.type, status: singleUser.userStatus.name}, ...oldSubs ]
        //         this.isLoading = false;
        //     } catch(error) {
        //         this.errorMessage = error.message;
        //         console.log(error.message)
        //     }
        // },
        async deleteInstrument(id: string, userId:string) {
            try {
                await $fetch(`/api/instruments/destroy/${id}`);
                let index;
                let userIndex;
                const user = this.users.filter((el, i) => {
                    userIndex = i;
                    return el.user.objectId === userId
                })[0];
                user.instruments.forEach((el, i) => {
                    if(el.objectId === id) {
                        index = i
                    }
                })
                const newInstruments = user.instruments;
                newInstruments.splice(index, 1);
                this.users[userIndex].instruments = newInstruments;
            } catch (error) {
                console.log(error.message)
            }
        },
        async getAllUsers(page: 'next' | 'prev' | undefined, resToShow: number | undefined) {
            this.isLoading = true;

            if(!resToShow || resToShow >= this.users.active.infos.length){
                let startAfter: string | null;
                if (page === 'next' && this.users.active.hasMore) {
                    startAfter = this.users.active.infos[this.users.active.infos.length - 1].id;
                }
                try {
                    const [activeSubs, users] = await $fetch('/api/users/getAllSubs', {
                        method: 'POST',
                        body: {
                            startAfter
                        }
                    });
                    this.displayedActiveUsers = [];
                    activeSubs.data.forEach(el => {
                        this.users.active.infos.push(el);
                        this.displayedActiveUsers.push(el)
                    });

                    this.users.active.hasMore = activeSubs.has_more;
                    this.isLoading = false;

                } catch (error) {
                    console.log(error.message);
                    this.isLoading = false;
                }
            } else {
                this.displayedActiveUsers = [];
                for(let i = 10; i > 0; i--) {
                    this.displayedActiveUsers.push(this.users.active.infos[resToShow - i])
                }
                console.log(this.users.active.infos, this.displayedActiveUsers)
                this.isLoading = false;
            }
        },
        async fetchInactiveUsers(status: 'pending' | 'canceled', page: number, limit: number) {
            this.isLoading = true;
            try {
                if((status === 'pending' && this.users.pending.total === null) || ((status === 'canceled' && this.users.canceled.total === null))) {
                    const total = await $fetch('/api/users/getInactiveUsers', {
                        method: 'POST',
                        body: {
                            userStatus: status,
                            getTotal: true
                        }
                    });
                    this.users[status].total = total;
                    console.log(this.users);
                }
                // next (se il totale e maggiore dell'attuale numero di elementi in this.user.infos) e prev
                const users = await $fetch('/api/users/getInactiveUsers', {
                    method: 'POST',
                    body: {
                        userStatus: status,
                        page, limit
                    }
                });
                this.users[status].infos = users;
                if(status === 'pending') this.displayedPendingUsers = users;
                if(status === 'canceled') this.displayedCanceledUsers = users;
                this.isLoading = false;
            } catch(error) {
                console.log(error.message);
                this.isLoading = false;
            }
        },
    }
})