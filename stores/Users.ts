import { defineStore } from 'pinia';
import {status} from "~/composables/statusIds";

type UsersList = {
    users: any[],
    displayedUsers: any[],
    isLoading: boolean,
    errorMessage: string,
    hasMore: boolean
}
export const useAllUsersStore = defineStore('allUserStore', {
    state: ():UsersList => ({
        users:[],
        displayedUsers:[],
        isLoading: false,
        errorMessage: '',
        hasMore: false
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
            console.log(resToShow, this.users.length)
            if(!resToShow || resToShow >= this.users.length){
                let startAfter: string | null;
                if (page === 'next' && this.hasMore) {
                    startAfter = this.users[this.users.length - 1].id;
                }
                try {
                    const [activeSubs, users] = await $fetch('/api/users/getAllSubs', {
                        method: 'POST',
                        body: {
                            startAfter
                        }
                    });
                    this.displayedUsers = [];
                    activeSubs.data.forEach(el => {
                        this.users.push(el);
                        this.displayedUsers.push(el)
                    });
                    console.log(this.users, this.displayedUsers)
                    this.hasMore = activeSubs.has_more;
                    this.isLoading = false;

                } catch (error) {
                    console.log(error.message);
                    this.isLoading = false;
                }
            } else {
                this.displayedUsers = [];
                for(let i = 10; i > 0; i--) {
                    this.displayedUsers.push(this.users[resToShow - i])
                }
                console.log(this.users, this.displayedUsers)
                this.isLoading = false;
            }
        }
    }
})