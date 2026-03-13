import { defineStore } from "pinia";
import Parse from "~/parseClient"
import type {UpdatedAudios, UpdatedData, UpdatedLinks, UpdatedPics, Request, DeletedMedia} from "@/composables/types";
import {createCorrectFilename} from "@/composables/createCorrectFilename";
import {status} from "~/composables/statusIds";
import {instrumentTypes} from "@/composables/instrumentIds";

type UserStore = {
    currentUser: User,
    userData: any,
    role: string,
    errorMessage: string,
    fullName: string,
    isLogged: boolean,
    isLoadingUser: boolean,
    isLoading: boolean,
    isLoggingOut: boolean,
    processTurn?: boolean,
}

type Subscription = {
    name?: string,
    surname?: string,
    company?: string,
    collectionType?: string | undefined,
    birthday: Date | string,
    vat: string,
    fiscalCode?: string,
    phone: string,
    email?: string,
    city: string,
    country: string,
    plan: number,
    bio?: string,
    userPics: {
        avatar: File,
        'id-front': File,
        'id-back': File,
        logo?: File
    }
}

type Instrument = {
    name: string,
    type: string,

    year?: string,
    'year-of-construction'?: string,
    stick?: string,
    'length-of-stick'?: string,
    frog?: string,
    pins?: string,
    'screw-and-eyelet'?: string,
    'diameter-of-the-ivory-circles'?: string,
    'diameter-of-the-mother-of-pearl-eyes'?: string,
    ferrule?: string,
    button?: string,
    'branding-iron'?: string,
    maker?: string,
    neck?: string,
    soundboard?: string,
    back?: string,
    sides?: string,
    bridge?: string,
    rosette?: string,
    'tuning-machines'?: string,
    'scale-length'?: string,
    fretboard?: string,
    body?: string,
    binding?: string,
    pickguard?: string,
    strings?: string,
    pickup?: string,
    varnish?: string,
    'body-length'?: string,
    'stop-length'?: string,
    'upper-bouts-length'?: string,
    'c-bouts'?: string,
    'lower-bouts-length'?: string,
    'ff-holes-distance'?: string,
    'upper-ribs-height'?: string,
    'lower-ribs-height'?: string,
    model?: string,
    wood?: string,
    sound?: string,
    info?: string,

    instrumentPics?: File[],
    instrumentLinks?: string[],
    instrumentAudios?: File[],
}

type User = {
    id?: string,
    token?: string,
    role?: string,
    sub?: any,
    createdAt?: Date,
    stripeID?: string
}

export const useUserStore = defineStore('userStore', {
    state: ():UserStore => ({
        currentUser: {},
        userData: {},
        role: '',
        errorMessage: '',
        fullName: '',
        isLogged: false,
        isLoadingUser: false,
        isLoading: false,
        processTurn: false,
        isLoggingOut: false,
    }),

    actions: {
        async login(username:string, password:string) {

            try {

                    Parse.enableEncryptedUser();
                    Parse.secret = 'QUASO';
                    await Parse.User.logIn(username, password);
                    const user = Parse.User.current();
                    const token = user.getSessionToken();

                    const roleQuery = new Parse.Query(Parse.Role);
                    roleQuery.equalTo('users', user);
                    const userRole = await roleQuery.find({sessionToken: token});
                    let role;
                    if(userRole.length > 0) {
                        role = userRole[0].get('name')
                    } else {
                        role = undefined;
                    }

                    const Sub = Parse.Object.extend('Subscription');
                    const querySub = new Parse.Query(Sub)
                    querySub.include("user");
                    querySub.include("userStatus");
                    querySub.equalTo('user', {className: "_User", objectId: user.id, __type: "Pointer"})
                    const sub = await querySub.find();
                    if(sub.length > 0) {
                        const stripeId = sub[0].attributes.user.get('stripeID');
                        const {subscriptions} = await $fetch('/api/subscription/getAllSubs', {
                            method: 'POST',
                            body: {customerId: stripeId}
                        });
                        if(subscriptions.data.length > 0 && (subscriptions.data[0].status !== 'active' && subscriptions.data[0].status !== 'trialing')) {
                            sub[0].set("isActive", false);
                            sub[0].set("userStatus", {className: "UserStatus", objectId: status.user.expired, __type: "Pointer"})
                            await sub[0].save(null, {sessionToken: this.currentUser.token});
                        }
                        this.currentUser.sub = {isActive: sub[0].get("isActive"), stripeSubID: sub[0].get('stripeSubID')};
                        this.currentUser.stripeID = stripeId;
                    }
                    this.currentUser.id = user.id;
                    this.currentUser.token = token;
                    this.currentUser.role = role;
                    this.currentUser.createdAt = user.get('createdAt');
                    console.log(this.currentUser)
                    if(user.get('name') !== undefined) {
                        this.fullName = user.get('name') + " " + user.get('lastname');
                    } else {
                        this.fullName = user.get('username');
                    }
                    this.isLogged = true;
                    await navigateTo('/login/success');
                    console.log(this.currentUser);

            } catch(error) {
                this.errorMessage = error.message;
            }
        },
        async signup(username:string, password:string, email:string, privacy:boolean) {

            if(privacy && username && password && email) {
                try {
                        Parse.enableEncryptedUser();
                        Parse.secret = 'QUASO';

                        const user = new Parse.User();
                        user.set("username", username);
                        user.set("password", password);
                        user.set("email", email);
                        await user.signUp();
                        console.log(user);
                        const loggedUser = Parse.User.current();
                        const token = loggedUser.getSessionToken();
                        this.currentUser.id = loggedUser.id;
                        this.currentUser.token = token;
                        this.currentUser.createdAt = new Date(Date.now());
                        this.fullName = username;
                        this.isLogged = true;
                        await navigateTo('/signup/success');


                } catch (error) {
                    this.errorMessage = error.message;
                }
            } else {
                if(!username || !password || !email) {
                    const missingInputs = []
                    this.errorMessage = "In order to proceed, you must provide ";
                    if(!username) missingInputs.push('a username');
                    if(!password) missingInputs.push('a password');
                    if(!email) missingInputs.push('an email');

                    if(missingInputs.length === 1) {
                        this.errorMessage += missingInputs[0] + '.';
                    } else {
                        const s = missingInputs.join(',-').split('-');
                        s[s.length - 2] = s[s.length - 2].slice(0, -1);
                        s.splice(-1, 0, 'and');
                        this.errorMessage += s.join(' ') + '.';
                    }

                }
                if(!privacy) {
                    if(this.errorMessage === '') {
                        this.errorMessage = "Privacy policy has to be accepted before proceeding";
                    } else {
                        this.errorMessage += " Also, privacy policy has to be accepted before proceeding";
                    }
                }
            }
        },
        async resetPassword(email:string) {
            try {
                await Parse.User.requestPasswordReset(email);
            } catch(error) {
                this.errorMessage = error.message;
                console.log(error.message)
            }
        },
        async destroyUser() {
            try {
                await Parse.User.logOut();
                await $fetch('/api/user/destroy', {
                    method: 'post',
                    body: {sessionToken: this.currentUser.token, userId: this.currentUser.id, role: this.currentUser.role}
                });

                await navigateTo('/account-deleted');
                this.$reset();
                localStorage.clear();
            } catch(error) {
                this.errorMessage = error.message;
                console.log(error.message)
            }
        },
        async logout() {
            try {
                await navigateTo('/logout');
                this.isLoggingOut = true;
                await Parse.User.logOut();
                await Parse.User._clearCache();
                this.$reset();
                localStorage.clear();

                Parse.enableEncryptedUser();
                Parse.secret = 'QUASO';
                const user = Parse.User.current();
                if(user) {
                    await Parse.User.logOut();
                }

                this.isLoggingOut = false;
            } catch(error) {
                this.errorMessage = error.message;
                this.isLoggingOut = false;
            }
        },
        clearError() {
            if(this.errorMessage !== '') {
                this.errorMessage = "";
            }
        },
        async getAllUserInfo(id:string) {
            this.isLoading = true;
            try {
                const [user, instruments, socialMedia] = await $fetch(`/api/user/${id}`, {
                    method: 'POST',
                    body: {sessionToken: this.currentUser.token}
                });

                if(!user) {
                    this.userData = {};
                    this.errorMessage = 'No subscription data found for this user.';
                    this.isLoading = false;

                    return;
                }

                const profileStripeId
                    = user.user?.stripeID
                    ?? user.user?.attributes?.stripeID
                    ?? this.currentUser.stripeID;
                const {subscriptions} = await $fetch('/api/subscription/getAllSubs', {
                    method: 'POST',
                    body: {customerId: profileStripeId}
                });

                user.instruments = [];
                for(let j = 0; j < instruments.length; j++) {
                    user.instruments.push(instruments[j]);
                }
                user.socialMedia = [];
                for(let j = 0; j < socialMedia.length; j++) {
                    user.socialMedia.push(socialMedia[j]);
                }
                this.userData = user;
                this.userData.subs = subscriptions.data;
                console.log('Subs: ', this.userData.subs);
                // await this.getOldSubs(id);
                this.userData.updatedInfo = {
                    name: this.userData.user.name,
                    lastname: this.userData.user.lastname,
                    birthday: useDateFormat(this.userData.user.birthday.iso, 'YYYY-MM-DD').value,
                    vat: this.userData.user.vat,
                    fiscalCode: this.userData.user.fiscalCode,
                    phone: this.userData.user.phone,
                    contactMail: this.userData.user.contactMail,
                    city: this.userData.user.city,
                    country: this.userData.user.country,
                    bio: this.userData.user.bio,
                    notifications: this.userData.user.notifications,
                    displayPic: {
                        name: this.userData.user.avatar.name,
                        url: this.userData.user.avatar.url
                    },
                    avatar: {
                        name: this.userData.user.avatar.name,
                        url: this.userData.user.avatar.url
                    }
                }

                if(this.userData.type !== 'Visitor') {
                    this.userData.updatedInfo.company = this.userData.user.company;
                    this.userData.updatedInfo.displayLogo = {
                        name: this.userData.user.logo?.name ?? '',
                        url: this.userData.user.logo?.url ?? ''
                    };
                    this.userData.updatedInfo.logo = {
                        name: this.userData.user.logo?.name ?? '',
                        url: this.userData.user.logo?.url ?? ''
                    }
                }
                this.isLoading = false;
            } catch(error) {
                console.log(error.message)
            }
        },
        async getUser(id:string) {
            this.isLoading = true;
            try {
                const [user, sub] = await $fetch(`/api/users/${id}`, {
                    method: 'post',
                    body: {sessionToken: this.currentUser.token}
                });
                this.userData = user;
                this.currentUser.sub = sub;
                this.isLoading = false;

            } catch(error) {
                this.errorMessage = error.message;
                this.isLoading = false;
            }
        },
        async getSub(id:string, getPlans:boolean = false) {
            this.isLoading = true;
            try {
                this.currentUser.sub = await $fetch(`/api/subscription/${id}`, {
                    method: 'POST',
                    body: {
                        sessionToken: this.currentUser.token
                    }
                });

                if(!Array.isArray(this.currentUser.sub) || this.currentUser.sub.length === 0) {
                    this.isLoading = false;

                    return;
                }

                if(getPlans) {
                    const activePlans = await $fetch('/api/getAllPlans');
                    const plans = activePlans.data.filter(el => el.active);
                    const subscriptionStripeId
                        = this.currentUser.sub[0].user?.stripeID
                        ?? this.currentUser.sub[0].user?.attributes?.stripeID
                        ?? this.currentUser.stripeID;

                    console.log(plans)
                    this.currentUser.sub[0].type === 'Constructor' ? this.currentUser.sub[0].type = 'Instrument Maker' : null;

                    switch(this.currentUser.sub[0].type) {
                        case 'Visitor':
                        case 'Instrument Maker':
                            this.currentUser.sub[0].chosenPlan = plans.filter(el => el.product.name === this.currentUser.sub[0].type)[0];
                            break;
                        case 'Collector':
                            this.currentUser.sub[0].chosenPlan = plans.filter(el => {
                                if(el.product.metadata.customer) {
                                    return el.product.metadata.customer.includes(subscriptionStripeId)
                                } else {
                                    return
                                }
                            })[0];
                            break;
                    }
                }

                this.isLoading = false;
            } catch(error) {
                console.log(error.message);
            }
        },
        async subscribe(infos:Subscription) {
            if(infos.plan === 0) {
                this.errorMessage = 'Please select a subscription plan';
                return;
            }

            if(infos.plan === 3 && (infos.company === '' || !infos.collectionType)) {
                this.errorMessage = 'Please fill in the collection required fields';
                return;
            }

            if((infos.name !== '' && infos.surname === '') || (infos.surname !== '' && infos.name === '')) {
                this.errorMessage = 'Both name and lastname are required';
                return;
            }

            if(infos.birthday === '' || infos.phone === '' || infos.city === '' || infos.country === '') {
                this.errorMessage = 'Please fill in all the required fields';
                return;
            }

            if(infos.plan !== 1 && (!infos.userPics.avatar || !infos.userPics["id-front"] || !infos.userPics["id-back"])) {
                this.errorMessage = 'Please choose an avatar image and the pictures of your ID';
                return;
            }

            if((infos.userPics.avatar && infos.userPics.avatar.size > 1048576)
                || (infos.userPics["id-front"] && infos.userPics["id-front"].size > 1048576)
                || (infos.userPics["id-back"] && infos.userPics["id-back"].size > 1048576)
                || (infos.userPics.logo && infos.userPics.logo.size > 1048576)) {
                this.errorMessage = 'The files you chose are too big';
                return;
            }

            if((infos.userPics.avatar && (infos.userPics.avatar.type !== "image/webp" && infos.userPics.avatar.type !== "image/png" && infos.userPics.avatar.type !== "image/png" && infos.userPics.avatar.type !== "image/jpeg"))
                || (infos.userPics["id-front"] && (infos.userPics["id-front"].type !== "image/webp" && infos.userPics["id-front"].type !== "image/png" && infos.userPics["id-front"].type !== "image/png" && infos.userPics["id-front"].type !== "image/jpeg"))
                || (infos.userPics["id-back"] && (infos.userPics["id-back"].type !== "image/webp" && infos.userPics["id-back"].type !== "image/png" && infos.userPics["id-back"].type !== "image/png" && infos.userPics["id-back"].type !== "image/jpeg"))
                || (infos.userPics.logo && (infos.userPics.logo.type !== "image/webp" && infos.userPics.logo.type !== "image/png" && infos.userPics.logo.type !== "image/png" && infos.userPics.logo.type !== "image/jpeg"))) {
                this.errorMessage = 'The files you chose are not supported';
                return;
            }

            if(infos.plan === 1 && !infos.userPics.avatar) {
                this.errorMessage = 'Please choose an avatar image';
                return;
            }

            let roleName;

            switch(infos.plan) {
                case 1:
                    roleName = 'Visitor';
                    break;
                case 2:
                    roleName = 'Constructor';
                    break;
                case 3:
                    roleName = 'Collector';
                    break;
            }

            Parse.enableEncryptedUser();
            Parse.secret = 'QUASO';
            const user = Parse.User.current();

            try {
                const acl = new Parse.ACL();
                acl.setPublicReadAccess(true);
                acl.setWriteAccess(this.currentUser.id, true);

                user.setACL(acl);

                if(infos.name !== '') {
                    user.set('name', infos.name);
                    user.set('lastname', infos.surname)
                }

                if(infos.company !== '') {
                    user.set('company', infos.company)
                }

                if(infos.collectionType) {
                    if(infos.collectionType === 'public') {
                        user.set('collectionType', true);
                    } else if(infos.collectionType === 'private'){
                        user.set('collectionType', false)
                    }
                }

                const avatarFile = new Parse.File(createCorrectFilename(infos.userPics.avatar.name), infos.userPics.avatar)
                user.set('avatar', avatarFile);

                if(infos.userPics.logo !== '') {
                    const logoFile = new Parse.File(createCorrectFilename(infos.userPics.logo.name), infos.userPics.logo)
                    user.set('logo', logoFile);
                }

                if(infos.plan !== 1) {
                    const idFrontFile = new Parse.File(createCorrectFilename(infos.userPics["id-front"].name), infos.userPics["id-front"])
                    const idBackFile = new Parse.File(createCorrectFilename(infos.userPics["id-back"].name), infos.userPics["id-back"])
                    user.set('idFront', idFrontFile);
                    user.set('idBack', idBackFile);
                }

                user.set('birthday', infos.birthday);
                user.set('vat', infos.vat);
                user.set('phone', infos.phone);
                user.set('city', infos.city);
                user.set('country', infos.country);

                if(infos.fiscalCode) {
                    user.set('fiscalCode', infos.fiscalCode)
                }

                if(infos.email) {
                    user.set('contactMail', infos.email)
                }

                if(infos.bio) {
                    user.set('bio', infos.bio)
                }

                // create customer on Stripe and retrieve his/her id
                const {customer} = await $fetch('/api/subscription/createCustomer', {
                    method: 'POST',
                    body: {
                        userId: user.id,
                        name: infos.name + " " + infos.surname
                    }
                });
                console.log(customer.id);
                user.set('stripeID', customer.id);

                await user.save();

                if(infos['social-media'].length > 0) {
                    const socialMediaArr = [];
                    const UserSocialMedia = Parse.Object.extend('UserSocialMedia');
                    infos['social-media'].forEach((el:string) => {
                        const userSocialMedia = new UserSocialMedia();
                        userSocialMedia.set('link', el);
                        userSocialMedia.set('user', user);

                        const acl = new Parse.ACL();
                        acl.setPublicReadAccess(true);
                        acl.setPublicWriteAccess(false);
                        acl.setWriteAccess(this.currentUser.id, true);
                        userSocialMedia.setACL(acl);

                        socialMediaArr.push(userSocialMedia);
                    })

                    await Parse.Object.saveAll(socialMediaArr, {sessionToken: this.currentUser.token});
                }

                const Sub = Parse.Object.extend('Subscription');
                const sub = new Sub();
                sub.set('type', roleName);
                sub.set('user', user);
                sub.set('isActive', false);
                if(infos.plan === 1) {
                    sub.set('userStatus', {className: "UserStatus", objectId: status.user.approved, __type: "Pointer"})
                } else {
                    sub.set('userStatus', {className: "UserStatus", objectId: status.user.pending, __type: "Pointer"})
                }

                const subAcl = new Parse.ACL();
                subAcl.setPublicReadAccess(false);
                subAcl.setPublicWriteAccess(false);
                subAcl.setReadAccess(this.currentUser.id, true);
                subAcl.setWriteAccess(this.currentUser.id, true);
                subAcl.setRoleReadAccess('Admin', true);
                subAcl.setRoleWriteAccess('Admin', true);
                sub.setACL(subAcl);

                await sub.save(null, {sessionToken: this.currentUser.token});


                this.currentUser.stripeID = customer.id;

                if(infos.plan === 1) {
                    await navigateTo(`/checkout/${user.id}`)
                } else {
                    await navigateTo('/subscription/wait-approval')
                }

            } catch(error) {
                this.errorMessage = error.message
            }
        },
        async updateSub() {
            if(!this.currentUser.id) return;

            this.isLoading = true;
            Parse.enableEncryptedUser();
            Parse.secret = 'QUASO';
            const user = Parse.User.current();

            try {
                console.log(this.currentUser.stripeID)
                this.currentUser.sub = await $fetch(`/api/subscription/${this.currentUser.id}`,
                    {
                        method: 'POST',
                        body: {
                            sessionToken: this.currentUser.token
                        }
                    });
                const updatedSub = await $fetch("/api/subscription/getActiveSub", {
                    method: 'POST',
                    body: {
                        customerId: this.currentUser.stripeID
                    }
                });
                console.log(updatedSub)
                const newSubId = updatedSub.subscriptions.data[0].id;
                const subType = this.currentUser.sub[0].type === 'Instrument Maker' ? 'Constructor' : this.currentUser.sub[0].type
                const roleQuery = new Parse.Query(Parse.Role);
                roleQuery.equalTo('name', subType);
                const role = await roleQuery.first();
                const relationRole = role.relation('users');
                relationRole.add(user);

                await role.save(null, {sessionToken: this.currentUser.token});

                this.currentUser.role = subType;
                console.log('role: ', this.currentUser.role)

                const userRelation = user.relation('role');
                userRelation.add(role);

                await user.save();

                const Sub = Parse.Object.extend('Subscription');
                const querySub = new Parse.Query(Sub)
                querySub.equalTo("objectId", this.currentUser.sub[0].objectId);
                const sub = await querySub.find();

                sub[0].set('isActive', true);
                sub[0].set('userStatus', {className: "UserStatus", objectId: status.user.active, __type: "Pointer"});
                sub[0].set('stripeSubID', newSubId);

                await sub[0].save(null, {sessionToken: this.currentUser.token});

                if(user.get('name') !== undefined) {
                    this.fullName = user.get('name') + " " + user.get('lastname');
                }

                this.currentUser.sub = {isActive: sub[0].get("isActive"), type: sub[0].get('type'), stripeSubID: newSubId};
                await this.getAllUserInfo(this.currentUser.id);
                this.isLoading = false;
            } catch(error) {
                console.log(error.message);
                this.isLoading = false;
                await navigateTo('/subscription/error')
            }
        },
        // async renewSub() {
        //     if(!this.currentUser.id) return;
        //     Parse.enableEncryptedUser();
        //     Parse.secret = 'QUASO';
        //     const user = Parse.User.current();
        //     this.isLoading = true;
        //     try {
        //         const startDate = new Date();
        //         const now = new Date();
        //         const endDate = new Date(now.setMonth(now.getMonth() + 1));
        //
        //         const Sub = Parse.Object.extend('Subscription');
        //         const querySub = new Parse.Query(Sub)
        //         querySub.equalTo("objectId", this.userData.objectId);
        //         const sub = await querySub.first();
        //
        //         const OldSub = Parse.Object.extend('OldSubscriptions');
        //         const oldSub = new OldSub();
        //         oldSub.set('type', this.currentUser.role);
        //         oldSub.set('user', user);
        //         oldSub.set('startDate', sub.get('startDate'));
        //         oldSub.set('endDate', sub.get('endDate'));
        //         await oldSub.save();
        //         this.userData.subs.shift();
        //         this.userData.subs.unshift({startDate: {iso: sub.get('startDate').toISOString()}, endDate: {iso: sub.get('endDate').toISOString()}, type: this.userData.type, status: 'Expired'})
        //
        //         sub.set('isActive', true);
        //         sub.set('userStatus', {className: "UserStatus", objectId: status.user.active, __type: "Pointer"});
        //         sub.set('startDate', startDate);
        //         sub.set('endDate', endDate)
        //         await sub.save();
        //
        //         this.currentUser.sub = sub;
        //         this.userData.userStatus.name = 'Active';
        //         this.userData.startDate.iso = startDate.toISOString();
        //         this.userData.endDate.iso = endDate.toISOString();
        //         this.userData.isActive = true;
        //
        //         this.userData.subs.unshift({startDate: this.userData.startDate, endDate: this.userData.endDate, type: this.userData.type, status: this.userData.userStatus.name});
        //         console.log('halo', this.userData.subs)
        //         this.isLoading = false;
        //     } catch(error) {
        //         this.errorMessage = error.message;
        //         console.log(error.message);
        //     }
        // },
        async createInstrument(infos:Instrument) {
            Parse.enableEncryptedUser();
            Parse.secret = 'QUASO';
            const user = Parse.User.current();
            console.log("Infos: ", infos);

            const Instrument = Parse.Object.extend('Instrument');
            const instrument = new Instrument();
            instrument.set('owner', user);
            instrument.set('name', infos.name);
            const parseFile = new Parse.File(createCorrectFilename(infos.instrumentPics[0].name), infos.instrumentPics[0]);
            instrument.set('previewImage', parseFile);

            if(infos["year-of-construction"]) {
                instrument.set('yearOfConstruction', Number(infos["year-of-construction"]))
            }
            if(infos.year) {
                instrument.set('year', Number(infos.year))
            }

            if(infos.type === instrumentTypes.type.cello || infos.type === instrumentTypes.type.violin || infos.type === instrumentTypes.type.viola || infos.type === instrumentTypes.type.doubleBass) {
                if (infos["body-length"]) {
                    instrument.set('bodyLength', Number(infos["body-length"]))
                } else {
                    instrument.set('bodyLength', 0)
                }
                if (infos["stop-length"]) {
                    instrument.set('stopLength', Number(infos["stop-length"]))
                } else {
                    instrument.set('stopLength', 0)
                }
                if (infos["lower-bouts-length"]) {
                    instrument.set('lowerBoutsLength', Number(infos["lower-bouts-length"]))
                } else {
                    instrument.set('lowerBoutsLength', 0)
                }
                if (infos["upper-bouts-length"]) {
                    instrument.set('upperBoutsLength', Number(infos["upper-bouts-length"]))
                } else {
                    instrument.set('upperBoutsLength', 0)
                }
                if (infos["c-bouts"]) {
                    instrument.set('cBouts', Number(infos["c-bouts"]))
                } else {
                    instrument.set('cBouts', 0)
                }
                if (infos["ff-holes-distance"]) {
                    instrument.set('ffHolesDistance', Number(infos["ff-holes-distance"]))
                } else {
                    instrument.set('ffHolesDistance', 0)
                }
                if (infos["upper-ribs-height"]) {
                    instrument.set('upperRibsHeight', Number(infos["upper-ribs-height"]))
                } else {
                    instrument.set('upperRibsHeight', 0)
                }
                if (infos["lower-ribs-height"]) {
                    instrument.set('lowerRibsHeight', Number(infos["lower-ribs-height"]))
                } else {
                    instrument.set('lowerRibsHeight', 0)
                }
                if(infos.model) {
                    instrument.set('model', infos.model)
                } else {
                    instrument.set('model', '-')
                }
                if(infos.wood) {
                    instrument.set('wood', infos.wood)
                } else {
                    instrument.set('wood', '-')
                }
                if(infos.varnish) {
                    instrument.set('varnish', infos.varnish)
                } else {
                    instrument.set('varnish', '-')
                }
                if(infos.sound) {
                    instrument.set('sound', infos.sound)
                } else {
                    instrument.set('sound', '-')
                }
            }
            if(infos.type === instrumentTypes.type.electricGuit || infos.type === instrumentTypes.type.acousticGuit || infos.type === instrumentTypes.type.classicalGuit) {
                if(infos.maker) {
                    instrument.set('maker', infos.maker)
                } else {
                    instrument.set('maker', '-')
                }
                if(infos.neck) {
                    instrument.set('neck', infos.neck)
                } else {
                    instrument.set('neck', '-')
                }
                if(infos["tuning-machines"]) {
                    instrument.set('tuningMachines', infos["tuning-machines"])
                } else {
                    instrument.set('tuningMachines', '-')
                }
                if(infos.bridge) {
                    instrument.set('bridge', infos.bridge)
                } else {
                    instrument.set('bridge', '-')
                }
                if(infos["scale-length"]) {
                    instrument.set('scaleLength', infos["scale-length"])
                } else {
                    instrument.set('scaleLength', '-')
                }
                if(infos.fretboard) {
                    instrument.set('fretboard', infos.fretboard)
                } else {
                    instrument.set('fretboard', '-')
                }
                if(infos.varnish) {
                    instrument.set('varnish', infos.varnish)
                } else {
                    instrument.set('varnish', '-')
                }
            }
            if(infos.type === instrumentTypes.type.electricGuit) {
                if(infos.body) {
                    instrument.set('body', infos.body)
                } else {
                    instrument.set('body', '-')
                }
                if(infos.binding) {
                    instrument.set('binding', infos.binding)
                } else {
                    instrument.set('binding', '-')
                }
                if(infos.pickguard) {
                    instrument.set('pickguard', infos.pickguard)
                } else {
                    instrument.set('pickguard', '-')
                }
                if(infos.strings) {
                    instrument.set('strings', infos.strings)
                } else {
                    instrument.set('strings', '-')
                }
                if(infos.pickup) {
                    instrument.set('pickup', infos.pickup)
                } else {
                    instrument.set('pickup', '-')
                }
            }
            if(infos.type === instrumentTypes.type.acousticGuit || infos.type === instrumentTypes.type.classicalGuit) {
                if(infos.soundboard) {
                    instrument.set('soundboard', infos.soundboard)
                } else {
                    instrument.set('soundboard', '-')
                }
                if(infos.back) {
                    instrument.set('back', infos.back)
                } else {
                    instrument.set('back', '-')
                }
                if(infos.sides) {
                    instrument.set('sides', infos.sides)
                } else {
                    instrument.set('sides', '-')
                }
                if(infos.rosette) {
                    instrument.set('rosette', infos.rosette)
                } else {
                    instrument.set('rosette', '-')
                }
            }
            if(infos.type === instrumentTypes.type.bow) {
                if(infos.stick) {
                    instrument.set('stick', infos.stick)
                } else {
                    instrument.set('stick', '-')
                }
                if(infos["length-of-stick"]) {
                    instrument.set('stickLength', Number(infos["length-of-stick"]))
                } else {
                    instrument.set('stickLength', 0)
                }
                if(infos.frog) {
                    instrument.set('frog', infos.frog)
                } else {
                    instrument.set('frog', '-')
                }
                if(infos.pins) {
                    instrument.set('pins', infos.pins)
                } else {
                    instrument.set('pins', '-')
                }
                if(infos["screw-and-eyelet"]) {
                    instrument.set('screwEyelet', infos["screw-and-eyelet"])
                } else {
                    instrument.set('screwEyelet', '-')
                }
                if(infos["diameter-of-the-ivory-circles"]) {
                    instrument.set('diameterIvory', Number(infos["diameter-of-the-ivory-circles"]))
                } else {
                    instrument.set('diameterIvory', 0)
                }
                if(infos["diameter-of-the-mother-of-pearl-eyes"]) {
                    instrument.set('diameterEyes', Number(infos["diameter-of-the-mother-of-pearl-eyes"]))
                } else {
                    instrument.set('diameterEyes', 0)
                }
                if(infos.ferrule) {
                    instrument.set('ferrule', infos.ferrule)
                } else {
                    instrument.set('ferrule', '-')
                }
                if(infos.button) {
                    instrument.set('button', infos.button)
                } else {
                    instrument.set('button', '-')
                }
                if(infos["branding-iron"]) {
                    instrument.set('brandingIron', infos["branding-iron"])
                } else {
                    instrument.set('brandingIron', '-')
                }
            }

            if(infos.info) {
                instrument.set('info', infos.info)
            }

            instrument.set('type', {className: "InstrumentType", objectId: infos.type, __type: "Pointer"})
            instrument.set('status', {className: "InstrumentStatus", objectId: status.instrument.pending, __type: "Pointer"});

            const acl = new Parse.ACL();
            acl.setPublicReadAccess(true);
            acl.setPublicWriteAccess(false);
            acl.setWriteAccess(this.currentUser.id, true);
            acl.setRoleWriteAccess('Admin', true);
            instrument.setACL(acl);

            console.log(instrument);

            try {

                await instrument.save(null, {sessionToken: this.currentUser.token});

                const Action = Parse.Object.extend('ActionHystory');
                const action = new Action();
                action.set('instrument', {className: "Instrument", objectId: instrument.id, __type: "Pointer"});
                action.set('agent', user);
                action.set('action', {className: "ActionType", objectId: status.actions.creation, __type: "Pointer"});
                action.set('operationId', useUUID());

                const actionAcl = new Parse.ACL();
                actionAcl.setPublicReadAccess(false);
                actionAcl.setPublicWriteAccess(false);
                actionAcl.setReadAccess(this.currentUser.id, true);
                actionAcl.setRoleReadAccess('Admin', true);
                actionAcl.setWriteAccess(this.currentUser.id, true);
                actionAcl.setRoleWriteAccess('Admin', true);
                action.setACL(actionAcl);

                await action.save(null, {sessionToken: this.currentUser.token});

                const mediaArr:any[] = [];
                const Media = Parse.Object.extend('InstrumentMedia');

                if(infos.instrumentLinks) {
                    infos.instrumentLinks.forEach(el => {
                        const link = new Media();
                        link.set('name', el.name);
                        link.set('display', el.display);
                        link.set('type', 'link')
                        link.set('instrument', {className: "Instrument", objectId: instrument.id, __type: "Pointer"});

                        const linkAcl = new Parse.ACL();
                        linkAcl.setPublicReadAccess(true);
                        linkAcl.setWriteAccess(this.currentUser.id, true);
                        link.setACL(linkAcl);

                        mediaArr.push(link);
                    })
                }
                if(infos.instrumentPics) {
                    infos.instrumentPics.forEach(el => {
                        const pic = new Media();
                        const parseFile = new Parse.File(createCorrectFilename(el.name), el)
                        pic.set('name', el.name);
                        pic.set('file', parseFile);
                        pic.set('type', 'image')
                        pic.set('instrument', {className: "Instrument", objectId: instrument.id, __type: "Pointer"});

                        const picAcl = new Parse.ACL();
                        picAcl.setPublicReadAccess(true);
                        picAcl.setWriteAccess(this.currentUser.id, true);
                        pic.setACL(picAcl);

                        mediaArr.push(pic);
                    })
                }
                if(infos.instrumentAudios) {
                    infos.instrumentAudios.forEach(el => {
                        const audio = new Media();
                        const parseFile = new Parse.File(createCorrectFilename(el.name), el)
                        audio.set('name', el.name);
                        audio.set('file', parseFile);
                        audio.set('type', 'audio')
                        audio.set('instrument', {className: "Instrument", objectId: instrument.id, __type: "Pointer"});

                        const audioAcl = new Parse.ACL();
                        audioAcl.setPublicReadAccess(true);
                        audioAcl.setWriteAccess(this.currentUser.id, true);
                        audio.setACL(audioAcl);

                        mediaArr.push(audio);
                    })
                }

                await Parse.Object.saveAll(mediaArr, {sessionToken: this.currentUser.token});

                await navigateTo(`/personal-area/profile/${this.currentUser.id}`);

            } catch(error) {
                this.errorMessage = error.message;
                console.log(error.message)
            }
        },
        async updateInstrument(
            instrumentId:string,
            updatedData:UpdatedData[],
            updatedPics:UpdatedPics[],
            updatedLinks:UpdatedLinks[],
            updatedAudios:UpdatedAudios[],
            deletedMedia:DeletedMedia[],
            requestMessage:Request,
            operationId:string) {

            Parse.enableEncryptedUser();
            Parse.secret = 'QUASO';
            const user = Parse.User.current();

            const Action = Parse.Object.extend('ActionHystory');
            const actionsArr:any[] = [];

            // update instrumentInfo + update userData
            if(updatedData.length > 0) {
                const Instrument = Parse.Object.extend('Instrument');
                const queryInstrument = new Parse.Query(Instrument);
                queryInstrument.equalTo('objectId', instrumentId);

                try {
                    const instrument = await queryInstrument.first();
                    updatedData.forEach(el => {
                        instrument.set(el.column, el.value);
                        addAction(el, this.currentUser.id as string);
                    })
                    await instrument.save(null, {sessionToken: this.currentUser.token});

                } catch(error) {
                    this.errorMessage = error.message;
                    console.log(error.message)
                }

                const instrumentData = this.findInstrument(instrumentId);
                updatedData.forEach(el => {
                    instrumentData[el.column] = el.value
                })
            }

            // insert rows for new media
            const Media = Parse.Object.extend('InstrumentMedia');
            const mediaArr:any[] = [];
            const oldObjectsIds:string[] = [];

            if(updatedLinks.length > 0) {
                updatedLinks.forEach(el => {
                    const link = new Media();
                    link.set('name', el.newLink);
                    link.set('display', el.newDisplay);
                    link.set('type', 'link')
                    link.set('instrument', {className: "Instrument", objectId: instrumentId, __type: "Pointer"});

                    const linkAcl = new Parse.ACL();
                    linkAcl.setPublicReadAccess(true);
                    linkAcl.setWriteAccess(this.currentUser.id, true);
                    link.setACL(linkAcl);

                    mediaArr.push(link);
                    addAction(el, this.currentUser.id as string);
                    if(el.oldObjectId !== undefined) oldObjectsIds.push(el.oldObjectId);
                })
            }
            if(updatedPics.length > 0) {
                updatedPics.forEach(el => {
                    const pic = new Media();
                    const parseFile = new Parse.File(createCorrectFilename(el.file.name), el.file)
                    pic.set('name', el.file.name);
                    pic.set('file', parseFile);
                    pic.set('type', 'image')
                    pic.set('instrument', {className: "Instrument", objectId: instrumentId, __type: "Pointer"});

                    const picAcl = new Parse.ACL();
                    picAcl.setPublicReadAccess(true);
                    picAcl.setWriteAccess(this.currentUser.id, true);
                    pic.setACL(picAcl);

                    mediaArr.push(pic);
                    addAction(el, this.currentUser.id as string);
                    if(el.oldObjectId !== undefined) oldObjectsIds.push(el.oldObjectId);
                })
            }
            if(updatedAudios.length > 0) {
                updatedAudios.forEach(el => {
                    const audio = new Media();
                    const parseFile = new Parse.File(createCorrectFilename(el.file.name), el.file)
                    audio.set('name', el.file.name);
                    audio.set('file', parseFile);
                    audio.set('type', 'audio')
                    audio.set('instrument', {className: "Instrument", objectId: instrumentId, __type: "Pointer"});

                    const audioAcl = new Parse.ACL();
                    audioAcl.setPublicReadAccess(true);
                    audioAcl.setWriteAccess(this.currentUser.id, true);
                    audio.setACL(audioAcl);

                    mediaArr.push(audio);
                    addAction(el, this.currentUser.id as string);
                    if(el.oldObjectId !== undefined) oldObjectsIds.push(el.oldObjectId)
                })
            }
            if(deletedMedia.length > 0) {
                deletedMedia.forEach(el => {
                    oldObjectsIds.push(el.oldObjectId);
                    addAction(el, this.currentUser.id as string);
                })
            }
            if(requestMessage.request !== '') {
                const action = new Action();
                action.set('instrument', {className: "Instrument", objectId: instrumentId, __type: "Pointer"});
                action.set('agent', user);
                action.set('action', {className: "ActionType", objectId: requestMessage.actionType, __type: "Pointer"});
                action.set('request',requestMessage.request);
                action.set('operationId', operationId);

                const actionAcl = new Parse.ACL();
                actionAcl.setPublicReadAccess(false);
                actionAcl.setPublicWriteAccess(false);
                actionAcl.setReadAccess(this.currentUser.id, true);
                actionAcl.setRoleReadAccess('Admin', true);
                actionAcl.setWriteAccess(this.currentUser.id, true);
                actionAcl.setRoleWriteAccess('Admin', true);
                action.setACL(actionAcl);

                actionsArr.push(action);
            }

            if(mediaArr.length > 0) {
                try {
                    await Parse.Object.saveAll(mediaArr, {sessionToken: this.currentUser.token});
                } catch(error) {
                    this.errorMessage = error.message;
                    console.log(error.message)
                }
            }

            // set old media to inactive
            if(oldObjectsIds.length > 0) {
                const queryOldMedia = new Parse.Query(Media);
                queryOldMedia.containedIn('objectId', oldObjectsIds);
                const oldMedia = await queryOldMedia.find();
                oldMedia.forEach(el => {
                    el.set('isActive', false)
                })
                try {
                    await Parse.Object.saveAll(oldMedia, {sessionToken: this.currentUser.token});
                } catch(error) {
                    this.errorMessage = error.message;
                    console.log(error.message)
                }
            }

            if(actionsArr.length > 0) {
                try {
                    await Parse.Object.saveAll(actionsArr, {sessionToken: this.currentUser.token});
                } catch(error) {
                    this.errorMessage = error.message;
                    console.log(error.message)
                }
            }
            function addAction(el:any, userId:string) {
                const action = new Action();
                action.set('instrument', {className: "Instrument", objectId: instrumentId, __type: "Pointer"});
                action.set('agent', user);
                action.set('action', {className: "ActionType", objectId: el.actionType, __type: "Pointer"});
                action.set('updates', el.update);
                action.set('operationId', operationId);

                const actionAcl = new Parse.ACL();
                actionAcl.setPublicReadAccess(false);
                actionAcl.setPublicWriteAccess(false);
                actionAcl.setReadAccess(userId, true);
                actionAcl.setRoleReadAccess('Admin', true);
                actionAcl.setWriteAccess(userId, true);
                actionAcl.setRoleWriteAccess('Admin', true);
                action.setACL(actionAcl);

                actionsArr.push(action);
            }

            // insert rows for every action taken (new requests go here)
        },
        async editRequest(instrumentId:string, instrumentName:string, request:string, userId:string) {
            const allUserStore = useAllUsersStore();

            const Action = Parse.Object.extend('ActionHystory');
            const action = new Action();
            action.set('instrument', {className: "Instrument", objectId: instrumentId, __type: "Pointer"});
            action.set('agent', {className: "_User", objectId: this.currentUser.id, __type: "Pointer"});
            action.set('action', {className: "ActionType", objectId: status.actions.editRequest, __type: "Pointer"});
            action.set('request', request);
            action.set('operationId', useUUID());
            console.log('quaso')

            const actionAcl = new Parse.ACL();
            actionAcl.setPublicReadAccess(false);
            actionAcl.setPublicWriteAccess(false);
            actionAcl.setReadAccess(userId, true);
            actionAcl.setRoleReadAccess('Admin', true);
            actionAcl.setWriteAccess(userId, true);
            actionAcl.setRoleWriteAccess('Admin', true);
            action.setACL(actionAcl);
            console.log('halo')

            try {
                await action.save(null, {sessionToken: this.currentUser.token});
                if(allUserStore.users.active.infos.filter(el => el.userInfo.objectId === userId)[0].userInfo.notifications) {
                    await $fetch('/api/users/approvalNewStep', {
                        method: 'post',
                        body: {
                            userId,
                            sessionToken: this.currentUser.token,
                            action: 'Request',
                            instrument: instrumentName,
                            request
                        }
                    })
                }

            } catch(error) {
                this.errorMessage = error.message;
                console.log(error.message)
            }
        },
        async approveInstrument(userId:string, instrumentId:string, instrumentName:string) {
            const allUserStore = useAllUsersStore();

            const Action = Parse.Object.extend('ActionHystory');
            const action = new Action();
            action.set('instrument', {className: "Instrument", objectId: instrumentId, __type: "Pointer"});
            action.set('agent', {className: "_User", objectId: this.currentUser.id, __type: "Pointer"});
            action.set('action', {className: "ActionType", objectId: status.actions.approval, __type: "Pointer"});
            action.set('operationId', useUUID());

            const actionAcl = new Parse.ACL();
            actionAcl.setPublicReadAccess(false);
            actionAcl.setPublicWriteAccess(false);
            actionAcl.setReadAccess(userId, true);
            actionAcl.setRoleReadAccess('Admin', true);
            actionAcl.setWriteAccess(userId, true);
            actionAcl.setRoleWriteAccess('Admin', true);
            action.setACL(actionAcl);

            try {
                await action.save(null, {sessionToken: this.currentUser.token});
                await $fetch('/api/instruments/confirmStatus', {
                    method: 'post',
                    body: {
                        instrumentId: instrumentId,
                        sessionToken: this.currentUser.token,
                        status: 'Approved'
                    }
                })

                if(allUserStore.users.active.infos.filter(el => el.userInfo.objectId === userId)[0].userInfo.notifications) {
                    await $fetch('/api/users/approvalNewStep', {
                        method: 'post',
                        body: {
                            userId,
                            sessionToken: this.currentUser.token,
                            action: 'Approval',
                            instrument: instrumentName,
                            request: ''
                        }
                    })
                }
                allUserStore.updateInstrumentStatus(userId, instrumentId, 'Approved')
            } catch(error) {
                this.errorMessage = error.message;
                console.log(error.message)
            }
        },
        async isYourTurn(agentId:string) {
            this.isLoading = true;
                    switch(this.currentUser.role) {
                        case 'Admin':
                            const query = new Parse.Query(Parse.User);
                            query.equalTo("objectId", agentId);
                            try {
                                const user = await query.first();
                                const role = user.relation('role');
                                const agentRole = await role.query().first();
                                if(agentRole.get('name') === 'Admin') {
                                    this.processTurn = false;
                                    this.isLoading = false;
                                } else {
                                    this.processTurn = true;
                                    this.isLoading = false;
                                }
                            } catch(error) {
                                this.errorMessage = error.message
                                this.isLoading = false;
                            }
                            break;
                        case 'Constructor':
                            if(agentId === this.currentUser.id) {
                                this.processTurn = false;
                                this.isLoading = false;
                                break;
                            }
                            this.processTurn = true;
                            this.isLoading = false;
                            break;
                        default:
                            this.processTurn = false;
                            this.isLoading = false;
                            break;
                    }
        },
        storeInstrumentMedia(instrumentId:string, media:any) {
            const instrument = this.findInstrument(instrumentId);
            instrument.media = media;
        },
        storeApprovalProcess(instrumentId:string, process:any) {
            const instrument = this.findInstrument(instrumentId);
            instrument.process = process;
        },
        findInstrument(instrumentId:string) {
            const singleInstrument = this.userData.instruments.filter(el => el.objectId === instrumentId)[0];
            const indexInstrument = this.userData.instruments.indexOf(singleInstrument);
            return this.userData.instruments[indexInstrument];
        },
        async updateTopInstruments(top:{objectId:string, top:boolean}[]) {
            console.log(top);
            const Instrument = Parse.Object.extend('Instrument');
            const queryInstrument = new Parse.Query(Instrument);
            queryInstrument.containedIn("objectId", top.map(el => el.objectId));
            try {
                const instruments = await queryInstrument.find();
                top.forEach(el => {
                    for(let i = 0; i < instruments.length; i++) {
                        if(el.objectId === instruments[i].id) {
                            instruments[i].set("topInstrument", el.top)
                        }
                    }
                })

                await Parse.Object.saveAll(instruments, {sessionToken: this.currentUser.token});
            } catch(error) {
                this.errorMessage = error.message
            }
        },
        // async getOldSubs(id:string) {
        //     try {
        //         const oldSubs = await $fetch(`/api/user/oldSubs/${id}`);
        //         if(oldSubs.length > 0) {
        //             oldSubs.forEach(el => {
        //                 el.status = 'Expired'
        //             });
        //         }
        //         this.userData.subs = [{startDate: this.userData.startDate, endDate: this.userData.endDate, type: this.userData.type, status: this.userData.userStatus.name}]
        //         if(oldSubs.length > 0) {
        //             this.userData.subs.push(...oldSubs);
        //         }
        //
        //     } catch(error) {
        //         this.errorMessage = error.message;
        //         console.log(error.message)
        //     }
        // },
        async updateUserData(arrayMap) {
            Parse.enableEncryptedUser();
            Parse.secret = 'QUASO';
            const user = Parse.User.current();
            console.log(arrayMap)

            for (let [key, value] of arrayMap.entries()) {
                if(key === 'avatar') {
                    const avatarFile = new Parse.File(createCorrectFilename(value.name), value);
                    user.set('avatar', avatarFile);
                    console.log(user)
                } else if(key === 'logo') {
                    const logoFile = new Parse.File(createCorrectFilename(value.name), value);
                    user.set('logo', logoFile);
                } else {
                    user.set(key, value);
                }

                if(key !== 'birthday' && key !== 'avatar' && key !== 'logo') {
                    this.userData.user[key] = this.userData.updatedInfo[key]
                } else if(key === 'avatar') {
                    this.userData.user.avatar.name = this.userData.updatedInfo.avatar.name;
                    this.userData.user.avatar.url = URL.createObjectURL(this.userData.updatedInfo.avatar);
                } else if(key === 'logo') {
                    if(this.userData.user.logo) {
                        this.userData.user.logo.name = this.userData.updatedInfo.logo.name;
                        this.userData.user.logo.url = URL.createObjectURL(this.userData.updatedInfo.logo);
                    } else {
                        this.userData.user.logo = {
                            name: this.userData.updatedInfo.logo.name,
                            url: URL.createObjectURL(this.userData.updatedInfo.logo)
                        }
                    }
                } else {
                    this.userData.user.birthday.iso = new Date(this.userData.updatedInfo.birthday).toISOString()
                }
            }
            try {
                await user.save();
            } catch(error) {
                console.log(error.message)
            }

        },
        async updateUserNotifications(notifications:boolean) {
            Parse.enableEncryptedUser();
            Parse.secret = 'QUASO';
            const user = Parse.User.current();
            user.set('notifications', notifications)
            await user.save();
            this.userData.user.notifications = this.userData.updatedInfo.notifications
        },
        async sendDeletion(id: string, message: string) {
            try {
                const instrument = this.userData.instruments.filter(el => el.objectId === id);
                await $fetch(`/api/instruments/removal/${id}`, {
                    method: 'post',
                    body: {
                        message,
                        sessionToken: this.currentUser.token,
                        user: this.userData.user.name + ' ' + this.userData.user.lastname,
                        instrument: instrument[0].name + ', ' + (instrument[0].year ?? instrument[0].yearOfConstruction)
                    }
                })
                instrument[0].deletionRequest = true;
            } catch (error) {
                console.log(error.message)
            }
        },
        async abortDeletion(id: string)         {
            try {
                const instrument = this.userData.instruments.filter(el => el.objectId === id);
                await $fetch(`/api/instruments/abort/${id}`, {
                    method: 'post',
                    body: {
                        sessionToken: this.currentUser.token,
                        user: this.userData.user.name + ' ' + this.userData.user.lastname,
                        instrument: instrument[0].name + ', ' + (instrument[0].year ?? instrument[0].yearOfConstruction)
                    }
                })
                instrument[0].deletionRequest = false;
            } catch (error) {
                console.log(error.message)
            }
        },
        async retrieveConfigs() {
            try {
                const configs = await $fetch('/api/manage-sub/retrieve');
                const role = this.currentUser.role === 'Constructor' ? 'Instrument Maker' : this.currentUser.role
                // const configId = configs.data.filter(el => el.metadata.sub_name === role)[0].id;
                const configId = configs.data[0].id;

                const {url} = await $fetch('/api/manage-sub/create-portal-session', {
                    method: 'POST',
                    body: {
                        configurationId: configId,
                        customerId: this.currentUser.stripeID,
                        userId: this.currentUser.id
                    }
                });
                await navigateTo(url, { external: true });
            } catch(error) {
                console.log(error.message)
            }
        }
    },
    persist: {
        storage: piniaPluginPersistedstate.cookies(),
    }
})
