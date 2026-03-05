import { defineStore } from 'pinia';
import {status} from "~/composables/statusIds";

type UsersList = {
    users: {
        active: {
            infos: any[],
            hasMore: boolean,
            db: any[]
        },
        trialing: {
            infos: any[],
            hasMore: boolean,
            db: any[]
        },
        pending: {
            infos: any[],
            total: number | null,
            currentPage: number
        },
        canceled: {
            infos: any[],
            total: number | null,
            currentPage: number
        }
    },
    displayedActiveUsers: any[],
    displayedTrialingUsers: any[],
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
                hasMore: false,
                db: []
            },
            trialing: {
                infos: [],
                hasMore: false,
                db: []
            },
            pending: {
                infos: [],
                total: null,
                currentPage: 1
            },
            canceled: {
                infos: [],
                total: null,
                currentPage: 1
            }
        },
        displayedActiveUsers: [],
        displayedTrialingUsers: [],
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
        // async fetchAllUsers() {
        //     this.isLoading = true;
        //     try {
        //         const [users, instruments, socialMedia] = await $fetch('/api/users/all');
        //         for(let i = 0; i < users.length; i++) {
        //             users[i].userInfo = Object.assign({}, users[i].user);
        //             users[i].instruments = [];
        //             for(let j = 0; j < instruments.length; j++) {
        //                 if(instruments[j].owner?.objectId === users[i].user?.objectId) {
        //                     users[i].instruments.push(instruments[j]);
        //                 }
        //             }
        //
        //             users[i].socialMedia = [];
        //             for(let j = 0; j < socialMedia.length; j++) {
        //                 if(socialMedia[j].user?.objectId === users[i].user?.objectId) {
        //                     users[i].socialMedia.push(socialMedia[j]);
        //                 }
        //             }
        //         }
        //         const finalUsers = users.filter(el => el.userInfo.name)
        //         this.users = finalUsers;
        //         console.log(finalUsers)
        //         this.isLoading = false;
        //     } catch(error) {
        //         console.error(error.message)
        //     }
        // },
        updateInstrumentStatus(userId:string, instrumentId:string, statusName:string) {
            const userGroup = this.users.active.infos;
            const singleUser = userGroup.filter(el => el.userInfo.objectId === userId)[0];
            const index = userGroup.indexOf(singleUser);
            const activeSingleInstrument = userGroup[index].userInfo.instruments.filter(el => el.objectId === instrumentId)[0];
            const indexActiveInstrument = userGroup[index].userInfo.instruments.indexOf(activeSingleInstrument);
            userGroup[index].userInfo.instruments[indexActiveInstrument].status.name = statusName;
            switch (statusName) {
                case 'Pending':
                    userGroup[index].userInfo.instruments[indexActiveInstrument].status.objectId = status.instrument.pending;
                    break;
                case 'Approved':
                    userGroup[index].userInfo.instruments[indexActiveInstrument].status.objectId = status.instrument.approved;
                    break;
                case 'Published':
                    userGroup[index].userInfo.instruments[indexActiveInstrument].status.objectId = status.instrument.published;
                    break;
            }
        },
        storeInstrumentMedia(userId:string, instrumentId:string, media:any) {
            const userGroup = this.users.active.infos;
            const singleUser = userGroup.filter(el => el.userInfo.objectId === userId)[0];
            const index = userGroup.indexOf(singleUser);
            const activeSingleInstrument = userGroup[index].userInfo.instruments.filter(el => el.objectId === instrumentId)[0];
            const indexActiveInstrument = userGroup[index].userInfo.instruments.indexOf(activeSingleInstrument);
            userGroup[index].userInfo.instruments[indexActiveInstrument].media = media;
        },
        storeApprovalProcess(userId:string, instrumentId:string, process:any) {
            const userGroup = this.users.active.infos;
            const singleUser = userGroup.filter(el => el.userInfo.objectId === userId)[0];
            const index = userGroup.indexOf(singleUser);
            const activeSingleInstrument = userGroup[index].userInfo.instruments.filter(el => el.objectId === instrumentId)[0];
            const indexActiveInstrument = userGroup[index].userInfo.instruments.indexOf(activeSingleInstrument);
            userGroup[index].userInfo.instruments[indexActiveInstrument].process = process;
        },
        async getUserSubs(id:string, query:'active'|'trialing'|'pending'|'canceled') {
            this.isLoading = true;
            let userGroup;
            let singleUser;
            let stripeID;
            switch(query) {
                case 'active':
                    userGroup = this.users.active.infos;
                    break;
                case 'trialing':
                    userGroup = this.users.trialing.infos;
                    break;
                case 'pending':
                    userGroup = this.users.pending.infos;
                    break;
                case 'canceled':
                    userGroup = this.users.canceled.infos;
                    break;
            }

            singleUser = userGroup.filter(el => el.userInfo.objectId === id)[0];
            stripeID = singleUser.userInfo.stripeID

            const index = userGroup.indexOf(singleUser);
            console.log('user backend', singleUser)
            try {
                const {subscriptions} = await $fetch('/api/subscription/getAllSubs', {
                    method: 'POST',
                    body: {customerId: stripeID}
                });
                console.log(subscriptions)
                userGroup[index].subs = subscriptions.data;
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
            const userStore = useUserStore();
            try {
                await $fetch(`/api/instruments/destroy/${id}`, {
                    method: 'POST',
                   body: {
                        sessionToken: userStore.currentUser.token
                   }
                });

                const userGroup = this.users.active.infos;
                const singleUser = userGroup.filter(el => el.userInfo.objectId === userId)[0];

                let index;

                singleUser.userInfo.instruments.forEach((el, i) => {
                    if(el.objectId === id) {
                        index = i
                    }
                })
                singleUser.userInfo.instruments.splice(index, 1);
            } catch (error) {
                console.log(error.message)
            }
        },
        async fetchActiveUsers(page?: 'next' | 'prev' | undefined, resToShow?: number | undefined) {
            this.isLoading = true;
            if(!resToShow) this.users.active.infos = [];
            if(!resToShow || (resToShow > this.users.active.infos.length && this.users.active.hasMore)){

                let startAfter: string | null;
                if (page === 'next') {
                    startAfter = this.users.active.infos[this.users.active.infos.length - 1].id;
                }
                try {
                    const [activeSubs, users, instruments, socialMedia] = await $fetch('/api/users/getActiveSubs', {
                        method: 'POST',
                        body: {
                            startAfter
                        }
                    });

                    for(let i = 0; i < users.length; i++) {
                        users[i].instruments = [];
                        for(let j = 0; j < instruments.length; j++) {
                            if(instruments[j].owner?.objectId === users[i].objectId) {
                                users[i].instruments.push(instruments[j]);
                            }
                        }

                        users[i].socialMedia = [];
                        for(let j = 0; j < socialMedia.length; j++) {
                            if(socialMedia[j].user?.objectId === users[i].objectId) {
                                users[i].socialMedia.push(socialMedia[j]);
                            }
                        }
                    }

                    activeSubs.data.forEach(el => {
                        for(let i = 0; i < users.length; i++) {
                            if(el.customer === users[i].stripeID) {
                                el.userInfo = users[i];

                            }
                        }
                    })

                    this.displayedActiveUsers = [];
                    activeSubs.data.forEach(el => {
                        this.users.active.infos.push(el);
                        this.displayedActiveUsers.push(el);
                    });
                    console.log('Quaso: ', this.displayedActiveUsers)
                    this.users.active.hasMore = activeSubs.has_more;
                    this.isLoading = false;

                } catch (error) {
                    console.log(error.message);
                    this.isLoading = false;
                }
            } else {
                this.displayedActiveUsers = [];
                for(let i = 10; i > 0; i--) {
                    if(this.users.active.infos[resToShow - i] === undefined) {
                        continue;
                    }
                    this.displayedActiveUsers.push(this.users.active.infos[resToShow - i])
                }
                console.log('Halo: ', this.displayedActiveUsers)
                this.isLoading = false;
            }
            console.log('finalHasMore: ', this.users.active.hasMore)
        },
        async fetchTrialingUsers(page?: 'next' | 'prev' | undefined, resToShow?: number | undefined) {
            this.isLoading = true;
            if(!resToShow) this.users.trialing.infos = [];
            if(!resToShow || (resToShow > this.users.trialing.infos.length && this.users.trialing.hasMore)){

                let startAfter: string | null;
                if (page === 'next') {
                    startAfter = this.users.trialing.infos[this.users.trialing.infos.length - 1].id;
                }
                try {
                    const [trialingSubs, users] = await $fetch('/api/users/getTrialingSubs', {
                        method: 'POST',
                        body: {
                            startAfter
                        }
                    });

                    trialingSubs.data.forEach(el => {
                        for(let i = 0; i < users.length; i++) {
                            if(el.customer === users[i].stripeID) {
                                el.userInfo = users[i];
                            }
                        }
                    })

                    this.displayedTrialingUsers = [];
                    trialingSubs.data.forEach(el => {
                        this.users.trialing.infos.push(el);
                        this.displayedTrialingUsers.push(el)
                    });
                    console.log('Quaso: ', this.displayedTrialingUsers)
                    this.users.trialing.hasMore = trialingSubs.has_more;
                    this.isLoading = false;

                } catch (error) {
                    console.log(error.message);
                    this.isLoading = false;
                }
            } else {
                this.displayedTrialingUsers = [];
                for(let i = 10; i > 0; i--) {
                    if(this.users.trialing.infos[resToShow - i] === undefined) {
                        continue;
                    }
                    this.displayedTrialingUsers.push(this.users.trialing.infos[resToShow - i])
                }
                console.log('Halo: ', this.displayedTrialingUsers)
                this.isLoading = false;
            }
            console.log('finalHasMore: ', this.users.trialing.hasMore)
        },
        async fetchInactiveUsers(status: 'pending' | 'canceled', page: number, limit: number, move?: 'next'|'prev'|undefined) {
            const userStore = useUserStore();
            this.isLoading = true;
            try {
                if((status === 'pending' && this.users.pending.total === null) || ((status === 'canceled' && this.users.canceled.total === null))) {
                    const total = await $fetch('/api/users/getInactiveUsers', {
                        method: 'POST',
                        body: {
                            sessionToken: userStore.currentUser.token,
                            userStatus: status,
                            getTotal: true
                        }
                    });
                    this.users[status].total = total;
                    console.log('getTotal: ', this.users);
                }

                if((move === 'next' && this.users[status].infos.length < this.users[status].total) || move === undefined) {
                    const [users, instruments, socialMedia] = await $fetch('/api/users/getInactiveUsers', {
                        method: 'POST',
                        body: {
                            sessionToken: userStore.currentUser.token,
                            userStatus: status,
                            page, limit
                        }
                    });

                    for(let i = 0; i < users.length; i++) {
                        users[i].instruments = [];
                        for(let j = 0; j < instruments.length; j++) {
                            if(instruments[j].owner?.objectId === users[i].user.objectId) {
                                users[i].instruments.push(instruments[j]);
                            }
                        }

                        users[i].socialMedia = [];
                        for(let j = 0; j < socialMedia.length; j++) {
                            if(socialMedia[j].user?.objectId === users[i].user.objectId) {
                                users[i].socialMedia.push(socialMedia[j]);
                            }
                        }
                    }

                    if(status === 'pending') this.displayedPendingUsers = [];
                    if(status === 'canceled') this.displayedCanceledUsers = [];
                    users.forEach(el => {
                        this.users[status].infos.push(el);
                        if(status === 'pending') {
                            this.displayedPendingUsers.push(el);
                        } else if(status === 'canceled') {
                            this.displayedCanceledUsers.push(el);
                        }
                    })
                    console.log('fetchNew: ', this.users);
                } else {
                    if(status === 'pending') {
                        this.displayedPendingUsers = [];
                        for (let i = 10; i > 0; i--) {
                            if(this.users.pending.infos[((page + 1) * limit) - i] === undefined) {
                                continue;
                            }
                            this.displayedPendingUsers.push(this.users.pending.infos[((page + 1) * limit) - i])
                        }
                    } else if(status === 'canceled') {
                        this.displayedCanceledUsers = [];
                        for (let i = 10; i > 0; i--) {
                            if(this.users.canceled.infos[((page + 1) * limit) - i] === undefined) {
                                continue;
                            }
                            this.displayedCanceledUsers.push(this.users.canceled.infos[((page + 1) * limit) - i])
                        }
                    }
                    console.log(this.displayedPendingUsers)
                    console.log('findOld: ', this.users);
                }
                this.users[status].currentPage = page + 1

                this.isLoading = false;
            } catch(error) {
                console.log(error.message);
                this.isLoading = false;
            }
        },
        async confirmStatus(userId:string, statusName:string) {
            const userStore = useUserStore();
            try {
                await $fetch('/api/users/confirmStatus', {
                    method: 'post',
                    body: {
                        userId: userId,
                        sessionToken: userStore.currentUser.token,
                        status: statusName
                    }
                });
                const user = this.users.pending.infos.filter(el => el.user.objectId === userId)[0];
                user.userStatus.objectId = status.user[statusName.toLowerCase()];
                user.userStatus.name = statusName;
            } catch(error) {
                console.log(error.message);
            }
        }
    }
})