<script setup lang="ts">
  import PwResetButton from "@/components/PwResetButton.vue";
  import Slideshow from "@/components/Slideshow.vue";

  const router = useRoute();
  const id = router.params.id;

  const userStore = useUserStore();
  const {userData, isLoading, errorMessage} = storeToRefs(userStore);
  console.log(userData)
  userStore.getAllUserInfo(id);
  const saveInfoDisabled = ref(true);
  const saveNotificationsDisabled = ref(true);
  const isSubmitting = ref(false);

  const defaultPic = new URL(`@/assets/images/DSC3566_a4798d69-8980-44b4-afe4-cce077825676.webp`, import.meta.url).href
  const userStatus = {status: ['Active', 'Canceled', 'Disabled'], user: 'subbed'}
  const tab = ref();
  const slideshow = ref(null);
  const showModal = ref({show: false, id:'', abort: false});
  const showCancelSubModal = ref(false);
  const showUpdateSubModal = ref(false);
  const isSending = ref(false);
  const requestSent = ref(false);
  const updatePlanSent = ref(false);
  const deletionMessage = ref('');
  const toggleModal = (i:number) => {
    slideshow.value.toggleModal(i)
  }

  const windowWidth = ref(window?.innerWidth);
  onMounted(() => {
    window.addEventListener('resize', () => {
      windowWidth.value = window.innerWidth;
    });
  });

  const headers = [
    {title: '', key: 'preview'},
    {title: 'Name', key: 'name', value: 'name'},
    {title: 'Year', key:'year', value: (data:any) => {
      return data.year ?? data.yearOfConstruction
      }},
    {title: 'Created', key: 'createdAt', value: (data:any) => {
        const date = useDateFormat(data.createdAt, 'DD/MM/YYYY');
        return date.value
      }},
    {title: 'Instruments status', key: 'status'},
    {title: 'Actions', key:'actions'}
  ]
  const headersSub = [
    {title: 'Name', key:'subType'},
    {title: 'Start', key: 'start'},
    {title: 'End', key: 'end'},
    {title: 'Status', key: 'status', value: 'status'},
    {title: 'Actions', key:'actions'}
  ]

  function selectStatusColor(status:string, index:number) {
    switch(index) {
      case 0:
        if(status === 'canceled' || status === 'unpaid') {
          return '#f87171'
        } else {
          return '#38bdf8'
        }
      default:
        return '#cbd5e1'
    }
  }
  function updatePic(e) {
    const [file] = e.target.files;
    userData.value.updatedInfo.displayPic.url = URL.createObjectURL(file);
    userData.value.updatedInfo.displayPic.name = file.name;
    userData.value.updatedInfo.avatar = file;
    console.log(userData.value.updatedInfo.avatar)
    saveInfoDisabled.value = false;
  }
  function submit(data: 'info' | 'notifications') {
    isSubmitting.value = true;
    switch(data) {
      case 'info':
        const infosMap = new Map(Object.entries(userData.value.updatedInfo));
        for (let [key, value] of infosMap.entries()) {
          if(value === "") {
            infosMap.set(key, undefined);
          }

          if(key === 'avatar' && value.url === userData.value.user.avatar.url) {
            infosMap.delete(key);
          }

          if(value === userData.value.user[key]
              || (key === 'birthday' && new Date(value).toISOString() === userData.value.user.birthday.iso)
              || key === 'displayPic') {
            infosMap.delete(key);
          }
          if(key === 'birthday' && new Date(value).toISOString() !== userData.value.user.birthday.iso) {
            infosMap.set(key, new Date(value))
          }
        }
        userStore.updateUserData(infosMap);
        saveInfoDisabled.value = true;
        isSubmitting.value = false;
        break;
      case 'notifications':
        isSubmitting.value = true;
        userStore.updateUserNotifications(userData.value.updatedInfo.notifications)
        saveNotificationsDisabled.value = true;
        isSubmitting.value = false;
        break;
    }
  }
  function reset() {
    userData.value.updatedInfo = {
      name: userData.value.user.name,
      lastname: userData.value.user.lastname,
      company: userData.value.user.company,
      birthday: useDateFormat(userData.value.user.birthday.iso, 'YYYY-MM-DD').value,
      vat: userData.value.user.vat,
      fiscalCode: userData.value.user.fiscalCode,
      phone: userData.value.user.phone,
      contactMail: userData.value.user.contactMail,
      city: userData.value.user.city,
      country: userData.value.user.country,
      bio: userData.value.user.bio,
      displayPic: {
        name: userData.value.user.avatar.name,
        url: userData.value.user.avatar.url
      },
      avatar: {
        name: userData.value.user.avatar.name,
        url: userData.value.user.avatar.url
      }
    }
    saveInfoDisabled.value = false;
  }
  function requestDeletion(id:string, abort:boolean) {
    showModal.value.show = true;
    showModal.value.id = id;
    if(abort) {
      showModal.value.abort = true;
    }
  }
  function hideModal() {
    showModal.value.show = false;
    showModal.value.id = '';
    showModal.value.abort = false;
    deletionMessage.value = ''
    requestSent.value = false;
  }
  function sendDeletionRequest(id:string, message:string) {
    isSending.value = true;
    userStore.sendDeletion(id, message);
    deletionMessage.value = '';
    isSending.value = false;
    requestSent.value = true;
  }
  function abortDeletionRequest(id:string) {
    isSending.value = true;
    userStore.abortDeletion(id);
    isSending.value = false;
    requestSent.value = true;
  }
  function cancelSubscription() {
    isSending.value = true;
    userStore.cancelSub(id);
    isSending.value = false;
    if(errorMessage.value === '') {
      updatePlanSent.value = true;
      userStore.getAllUserInfo(id);
    }
  }
  function updateSubscription() {
    isSending.value = true;
    userStore.updatePlan(userData.value.subs[0].id, userData.value.subs[0].plan.product, userData.value.subs[0].plan.interval);
    isSending.value = false;
    if(errorMessage.value === '') {
      updatePlanSent.value = true;
      userStore.getAllUserInfo(id);
    }
  }
  function close(type: 'update'|'delete') {
    updatePlanSent.value = false;
    if(type === 'update') {
      showUpdateSubModal.value = false;
    } else {
      showCancelSubModal.value = false;
    }
  }

</script>

<template>
  <Slideshow :data=userData type='user' ref="slideshow"/>
  <section>
    <div v-if="isLoading === true" class="text-9xl text-h-orange flex align-center justify-center pt-32 font-regular">
      <Loader/>
    </div>
    <div v-else class="flex flex-col gap-4 py-16">
      <h3 class="font-regular text-3xl pb-4 pl-2">USER PROFILE</h3>
      <v-card class="w-full px-8 py-8 font-regular">
        <div class="flex gap-4">
          <img class="h-24 w-24 object-cover rounded" :src="userData.user.avatar?.url ? userData.user.avatar.url : defaultPic" alt="user-avatar"/>
          <div>
            <h4 class="font-bold pt-2">{{userData.type === 'Constructor' || userData.type === 'Visitor' ? userData.user.name + " " + userData.user.lastname : userData.user.company}}</h4>
            <p class="text-sm">{{userData.type === 'Constructor' ? 'Instrument Maker' : userData.type}}</p>
          </div>
        </div>
        <v-tabs
            v-model="tab"
            align-tabs="start"
            class="mt-4"
        >
          <v-tab :value="1">Profile</v-tab>
          <v-tab v-if="userData.type !== 'Visitor'" :value="2">Instruments list</v-tab>
          <v-tab :value="3">Subscription</v-tab>
          <v-tab :value="4">Settings</v-tab>
        </v-tabs>
      </v-card>
      <div class="flex flex-col-reverse gap-4 min-[840px]:flex-row">

        <v-card title="Status" class="min-[840px]:w-1/3 w-full h-[150px]">
          <v-select :items="userStatus.status" v-model="userData.userStatus.name" class="w-[90%] mx-auto" :disabled=true>
          </v-select>
        </v-card>

        <v-tabs-window v-model="tab" class="min-[840px]:w-2/3 w-full">
          <v-tabs-window-item :value=1>
            <v-card title="Info" class="relative" style="z-index: 50">
              <table class="w-full">
                <tbody class="text-sm">
                <tr>
                  <td class="px-6">Picture</td>
                  <td>
                    <button @click="toggleModal(2)">
                      <img class="h-12 w-12 object-cover rounded" :src="userData.user.avatar.url ?? defaultPic" alt="user-avatar"/>
                    </button>
                  </td>
                </tr>
                <tr v-if="userData.user.logo">
                  <td class="px-6">Logo</td>
                  <td>
                    <button @click="toggleModal(3)">
                      <img class="h-12 w-12 object-cover rounded" :src="userData.user.logo.url" alt="company-logo"/>
                    </button>
                  </td>
                </tr>
                <tr>
                  <td class="px-6">ID Card</td>
                  <td class="flex gap-2 py-4">
                    <button @click="toggleModal(0)">
                      <img class="h-12 w-12 object-cover rounded" :src="userData.user.idFront?.url ? userData.user.idFront.url : defaultPic" alt="user-idFront"/>
                    </button>
                    <button @click="toggleModal(1)">
                      <img class="h-12 w-12 object-cover rounded" :src="userData.user.idBack?.url ? userData.user.idBack.url : defaultPic" alt="user-idBack"/>
                    </button>
                  </td>
                </tr>
                <tr>
                  <td class="px-6">Subscription</td>
                  <td class="py-4">{{userData.type === 'Constructor' ? 'Maker' : userData.type}}</td>
                </tr>
                <tr>
                  <td class="px-6">Name</td>
                  <td class="py-4">{{
                      userData.type === 'Constructor' || userData.type === 'Visitor'
                          ?  userData.user.name + " " + userData.user.lastname
                          : userData.user.company
                    }}</td>
                </tr>
                <tr>
                  <td class="px-6">Email</td>
                  <td class="py-4">{{userData.user.email}}</td>
                </tr>
                <tr>
                  <td class="px-6">Contact email</td>
                  <td class="py-4">{{userData.user.contactMail ?? '-'}}</td>
                </tr>
                <tr>
                  <td class="px-6">City</td>
                  <td class="py-4">{{userData.user.city ?? '-'}}</td>
                </tr>
                <tr>
                  <td class="px-6">Country</td>
                  <td class="py-4">{{userData.user.country ?? '-'}}</td>
                </tr>
                <tr>
                  <td class="px-6">Phone</td>
                  <td class="pt-4 pb-6">{{userData.user.phone ?? '-'}}</td>
                </tr>
                <tr>
                  <td class="px-6">Bio</td>
                  <td class="py-4 pr-6">{{userData.user.bio ?? '-'}}</td>
                </tr>
                </tbody>
              </table>
            </v-card>
            <v-card v-if="userData.socialMedia.length > 0" title="Social media" class="mt-4">
              <div class="flex flex-col px-6 pb-6">
                <NuxtLink v-for="socialMedia in userData.socialMedia" :key="socialMedia.link" :to="socialMedia.link" class="" target="_blank">
                  {{socialMedia.link}}
                </NuxtLink>
              </div>
            </v-card>
          </v-tabs-window-item>
          <v-tabs-window-item v-if="userData.type !== 'Visitor'" :value=2>
            <v-card>
              <v-card-title class="add-instrument w-full d-flex justify-between align-center px-6 py-6">
                <p class="inline-block">Instrument List</p>
                <NuxtLink v-if="userData.userStatus.name === 'Active'" to="/personal-area/new-instrument" class="mini-padding flex gap-2 align-center rounded text-white text-sm px-2 bg-sky-600 inline-block py-2 font-regular w-fit">
                  <AddIcon/>
                  {{ windowWidth > 460 ? 'Add an instrument' : '' }}
                </NuxtLink>
                <button v-else class="mini-padding flex gap-2 align-center rounded text-slate-300 text-sm px-2 bg-slate-100 inline-block py-2 font-regular w-fit" disabled>
                  <AddIcon class="text-slate-300"/>
                  {{ windowWidth > 460 ? 'Add an instrument' : '' }}
                </button>
              </v-card-title>
              <v-card-item>
                <v-data-table :items="userData.instruments" :headers="headers">
                  <template v-slot:item.preview="{item}">
                    <div class="w-[50px] h-[50px] my-2">
                      <img class="w-[50px] h-[50px] rounded object-cover" :src="item.previewImage.url" alt="instrument-preview"/>
                    </div>
                  </template>
                  <template v-slot:item.status="{item}">
                    <div>
                      <v-chip v-if="!item.deletionRequest"
                          :text="item.status.name"
                          :color="item.status.name === 'Approved' || item.status.name === 'Published' ? '#4ade80' : '#f87171'"
                      ></v-chip>
                      <v-chip v-else
                           text="Deletion Request"
                           color="#f87171"
                      ></v-chip>
                    </div>
                  </template>
                  <template v-slot:item.actions="{item}">
                    <div class="flex gap-2">
                      <NuxtLink :to="`/personal-area/profile/${id}/instrument/${item.objectId}`">
                        <v-chip>
                          &rarr;
                        </v-chip>
                      </NuxtLink>
                      <button @click="requestDeletion(item.objectId, item.deletionRequest)">
                        <v-chip>
                          <Trash v-if="!item.deletionRequest"/>
                          <Close v-else/>
                        </v-chip>
                      </button>
                    </div>
                  </template>
                </v-data-table>
              </v-card-item>
            </v-card>
          </v-tabs-window-item>
          <v-tabs-window-item :value=3>
            <v-card title="Subscription">
              <div v-if="isLoading === true"><Loader/></div>
              <v-data-table v-else
                            width="100%"
                            :items-per-page=10
                            :headers="headersSub"
                            :items="userData.subs"
              class="px-4">
                <template v-slot:item.subType="{item, index}">
                  <div>
                    <p :class="`${index === 0 ? 'text-slate-950' : 'text-slate-300'}`">
                      {{ item.metadata.sub_name }}
                      <span v-if="item.metadata.sub_name === 'Visitor'">
                         ({{item.plan.interval}}ly)
                      </span>
                    </p>
                  </div>
                </template>
                <template v-slot:item.start="{item, index}">
                  <div>
                    <p :class="`${index === 0 ? 'text-slate-950' : 'text-slate-300'}`">{{ useDateFormat(new Date(item.current_period_start * 1000), 'DD/MM/YYYY').value }}</p>
                  </div>
                </template>
                <template v-slot:item.end="{item, index}">
                  <div>
                    <p :class="`${index === 0 ? 'text-slate-950' : 'text-slate-300'}`">{{ useDateFormat(new Date(item.current_period_end * 1000), 'DD/MM/YYYY').value }}</p>
                  </div>
                </template>
                <template v-slot:item.status="{item, index}">
                  <div>
                    <v-chip
                        :text="capitalFirst(item.status)"
                        :color="selectStatusColor(item.status, index)"
                    ></v-chip>
                  </div>
                </template>
                <template v-slot:item.actions="{item, index}">
                  <div v-if="index === 0 && item.status === 'active'">
                    <div v-if="isLoading === true">
                      <v-progress-circular size="15" indeterminate="disable-shrink"></v-progress-circular>
                    </div>
                    <div v-else class="flex gap-2">
                      <button v-if="item.metadata.sub_name === 'Visitor'" @click="() => showUpdateSubModal = true" class="bg-sky-500 text-white text-sm px-2 py-1 rounded">Update</button>
                      <button @click="() => showCancelSubModal = true" class="bg-red-500 text-white text-sm px-2 py-1 rounded">Cancel</button>
                    </div>
                  </div>
                  <div v-else-if="index === 0 && (item.status === 'canceled' || item.status === 'expired'|| item.status === 'incomplete_expired')">
                    <div v-if="isLoading === true">
                      <v-progress-circular size="15" indeterminate="disable-shrink"></v-progress-circular>
                    </div>
                    <div v-else>
                      <NuxtLink :to="`/checkout/${id}`" class="bg-sky-500 text-white text-sm px-2 py-1 rounded">Renew</NuxtLink>
                    </div>
                  </div>
                </template>
              </v-data-table>
            </v-card>
          </v-tabs-window-item>
          <v-tabs-window-item :value=4>
            <v-card title="Settings" >
              <div class="flex flex-col gap-2 mb-4">
                <Accordion question="Personal info" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
                  <table class="w-full">
                    <tbody class="text-sm">
                    <tr>
                      <td class="px-6">Profile picture</td>
                      <td class="py-3">
                        <label for="pic-profile" id="label-pic-profile" class="relative w-[200px] h-[200px] flex flex-col align-center justify-center label inline-block rounded cursor-pointer flex flex-col align-center">
                          <img id="preview-pic-profile" class="rounded w-[200px] h-[200px] object-cover" :alt="userData.updatedInfo.displayPic.name" :src="userData.updatedInfo.displayPic.url"/>
                          <span class="absolute top-0 right-0 mt-2 mr-2 flex gap-2 bg-slate-50 rounded p-1">
                              <Update/>
                        </span>
                        </label>
                        <input id="pic-profile" type="file" @change="updatePic" accept="image/*" :disabled="isSubmitting"/>
                      </td>
                    </tr>
                    <tr>
                      <td class="px-6">Username</td>
                      <td class="py-3">{{userData.user.username}}</td>
                    </tr>
                    <tr>
                      <td class="px-6">Email</td>
                      <td class="py-3">{{userData.user.email}}</td>
                    </tr>
                    <tr>
                      <td class="px-6">Name</td>
                      <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="userData.updatedInfo.name" @input="saveInfoDisabled = false" :disabled="isSubmitting"/></td>
                    </tr>
                    <tr>
                      <td class="px-6">Last name</td>
                      <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="userData.updatedInfo.lastname" @input="saveInfoDisabled = false" :disabled="isSubmitting"/></td>
                    </tr>
                    <tr>
                      <td class="px-6">Company</td>
                      <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="userData.updatedInfo.company" @input="saveInfoDisabled = false" :disabled="isSubmitting"/></td>
                    </tr>
                    <tr>
                      <td class="px-6">Birthday</td>
                      <td class="py-3"><input type="date" class="bg-slate-50 p-1 rounded w-full" v-model="userData.updatedInfo.birthday" @input="saveInfoDisabled = false" :disabled="isSubmitting"/></td>
                    </tr>
                    <tr>
                      <td class="px-6">VAT</td>
                      <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="userData.updatedInfo.vat" @input="saveInfoDisabled = false" :disabled="isSubmitting"/></td>
                    </tr>
                    <tr>
                      <td class="px-6">Fiscal code</td>
                      <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="userData.updatedInfo.fiscalCode" @input="saveInfoDisabled = false" :disabled="isSubmitting"/></td>
                    </tr>
                    <tr>
                      <td class="px-6">Phone</td>
                      <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="userData.updatedInfo.phone" @input="saveInfoDisabled = false" :disabled="isSubmitting"/></td>
                    </tr>
                    <tr>
                      <td class="px-6">Contact mail</td>
                      <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="userData.updatedInfo.contactMail" @input="saveInfoDisabled = false" :disabled="isSubmitting"/></td>
                    </tr>
                    <tr>
                      <td class="px-6">City</td>
                      <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="userData.updatedInfo.city" @input="saveInfoDisabled = false" :disabled="isSubmitting"/></td>
                    </tr>
                    <tr>
                      <td class="px-6">Country</td>
                      <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="userData.updatedInfo.country" @input="saveInfoDisabled = false" :disabled="isSubmitting"/></td>
                    </tr>
                    <tr>
                      <td class="px-6">Bio</td>
                      <td class="py-3 pr-6"><textarea class="bg-slate-50 p-1 rounded w-full" v-model="userData.updatedInfo.bio" @input="saveInfoDisabled = false" :disabled="isSubmitting"/></td>
                    </tr>
                    </tbody>
                  </table>
                  <div v-if="isSubmitting" class="w-full flex gap-2 justify-end">
                    <div class="rounded px-2 py-1 bg-gray-200">
                      <v-progress-circular size="15" indeterminate="disable-shrink"></v-progress-circular>
                    </div>
                  </div>
                  <div v-else class="w-full flex gap-2 justify-end">
                    <button :class="`${saveInfoDisabled ? 'bg-slate-100 text-slate-300' : 'bg-slate-300 text-slate-950'} rounded px-2 py-1 text-sm`" @click="reset" :disabled="saveInfoDisabled">Reset</button>
                    <button :class="`${saveInfoDisabled ? 'bg-slate-100 text-slate-300' : 'bg-sky-600 text-white'} rounded px-2 py-1 text-sm`" @click="submit('info')" :disabled="saveInfoDisabled">Save changes</button>
                  </div>
                </Accordion>
                <Accordion question="Notifications" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
                  <table class="w-full">
                    <tbody class="text-sm">
                    <tr>
                      <td class="px-6">Receive an email every time MIR updates the approval process of one of your instruments</td>
                      <td class="py-3"><input type="checkbox" class="bg-slate-50 p-1 rounded w-full" v-model="userData.updatedInfo.notifications" :checked="userData.updatedInfo.notifications" @input="saveNotificationsDisabled = !saveNotificationsDisabled"/></td>
                    </tr>
                    </tbody>
                  </table>
                  <div v-if="isSubmitting" class="w-full flex gap-2 justify-end">
                    <div class="rounded px-2 py-1 bg-gray-200">
                      <v-progress-circular size="15" indeterminate="disable-shrink"></v-progress-circular>
                    </div>
                  </div>
                  <div v-else class="w-full flex gap-2 justify-end pt-3">
                    <button :class="`${saveNotificationsDisabled ? 'bg-slate-100 text-slate-300' : 'bg-sky-600 text-white'} rounded px-2 py-1 text-sm`" @click="submit('notifications')" :disabled="saveNotificationsDisabled">Save changes</button>
                  </div>
                </Accordion>
                <Accordion question="Reset password" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
                <div class="w-full flex justify-between align-center gap-4 text-sm">
                  <p>
                    If you want to reset your password, click on the button. An email will be sent to you with the instructions.
                  </p>
                  <PwResetButton :email="userData.user.email" />
                </div>
              </Accordion>
                <Accordion question="Delete account" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
                  <div class="w-full flex justify-between align-center gap-4 text-sm">
                    <p>
                      Deleting your account will result in the immediate termination of your subscription. You will not be able to access to your personal area and all the instruments you have previously registered will be deleted and removed from MIR platform.
                    </p>
                    <DeleteButton :email="userData.user.email" />
                  </div>
                </Accordion>
              </div>
            </v-card>
          </v-tabs-window-item>
        </v-tabs-window>
      </div>
    </div>
  </section>

  <div id="modal-request" :class="`${showModal.show ? '' : 'hidden'} w-full h-full flex flex-col align-center justify-center fixed top-0 left-0 bg-slate-800/50`" style="z-index:90">
    <div v-if="!requestSent && showModal.abort" class="rounded bg-white shadow-lg p-8 w-[600px] flex flex-col align-center justify-center">
      <div class="w-100">
        <h5 class="mb-2 text-lg">Your deletion request is still under evaluation.</h5>
        <p class="mb-6">Do you want to withdraw it?</p>
      </div>
      <div v-if="isSending" class="flex align-center justify-center gap-2 w-full">
        <v-progress-circular size="18" indeterminate="disable-shrink"></v-progress-circular>
      </div>
      <div v-else class="flex align-center justify-end gap-2 w-full">
        <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="hideModal">Back</button>
        <button class="px-2 py-1 bg-sky-600 rounded text-white" @click="abortDeletionRequest(showModal.id)">Withdraw</button>
      </div>
    </div>
    <div v-else-if="!requestSent" class="rounded bg-white shadow-lg p-8 w-[600px] flex flex-col align-center justify-center">
      <div class="w-100">
        <h5 class="mb-2 text-lg">A deletion request will be forwarded to MIR.</h5>
        <p class="mb-6">Please let us know what prompted your request.</p>
      </div>
      <textarea v-model="deletionMessage" class="bg-gray-100 mb-4 rounded w-100 h-[200px] p-2"></textarea>
      <div v-if="isSending" class="flex align-center justify-center gap-2 w-full">
        <v-progress-circular size="18" indeterminate="disable-shrink"></v-progress-circular>
      </div>
      <div v-else class="flex align-center justify-end gap-2 w-full">
        <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="hideModal">Back</button>
        <button class="px-2 py-1 bg-sky-600 rounded text-white" @click="sendDeletionRequest(showModal.id, deletionMessage)">Send</button>
      </div>
    </div>
    <div v-else class="rounded bg-white shadow-lg p-8 w-[600px] flex flex-col align-center justify-center">
      <div v-if="showModal.abort">
        <h5 class="mb-2 text-lg">Your deletion request has been withdrawn.</h5>
        <p class="mb-6">The process of removing your instrument from the archive has been interrupted.</p>
      </div>
      <div v-else>
        <h5 class="mb-2 text-lg">Your deletion request has been sent.</h5>
        <p class="mb-6">Until MIR has reviewed the request, you can withdraw it at any time.</p>
      </div>
      <div class="flex align-center justify-end gap-2 w-full">
        <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="hideModal">Back</button>
      </div>
    </div>
  </div>

  <div id="cancel-sub-modal" :class="`${showCancelSubModal ? '' : 'hidden'} w-full h-full flex flex-col align-center justify-center fixed top-0 left-0 bg-slate-800/50`" style="z-index:90">
    <div class="rounded bg-white shadow-lg p-8 w-[600px] mx-auto flex flex-col align-center justify-center">
      <div v-if="!updatePlanSent && errorMessage !== ''">
        <p class="mb-2 text-lg">{{errorMessage}}</p>
        <div class="flex align-center justify-center w-full gap-2">
          <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="close('delete')">Ok</button>
        </div>
      </div>
      <div v-else-if="!updatePlanSent">
        <h5 class="mb-2 text-lg">You are about to cancel your subscription.</h5>
          <p class="mb-6">No refund will be provided. Are you sure to proceed?</p>
        <div v-if="isSending" class="flex align-center justify-center gap-2">
          <v-progress-circular size="18" indeterminate="disable-shrink"></v-progress-circular>
        </div>
        <div v-else class="flex align-center justify-center gap-2">
          <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="() => showCancelSubModal = false">Back</button>
          <button class="px-2 py-1 bg-red-500 rounded text-white" @click="cancelSubscription">Cancel subscription</button>
        </div>
      </div>
      <div v-else>
        <p class="mb-2 text-lg">Your subscription plan was canceled successfully!</p>
        <div class="flex align-center justify-center w-full gap-2">
          <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="close('delete')">Ok</button>
        </div>
      </div>
    </div>
  </div>

  <div id="update-sub-modal" :class="`${showUpdateSubModal ? '' : 'hidden'} w-full h-full flex flex-col align-center justify-center fixed top-0 left-0 bg-slate-800/50`" style="z-index:90">
    <div class="rounded bg-white shadow-lg p-8 w-[600px] mx-auto flex flex-col align-center justify-center">
      <div v-if="!updatePlanSent && errorMessage !== ''">
        <p class="mb-2 text-lg">{{errorMessage}}</p>
        <div class="flex align-center justify-center w-full gap-2">
          <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="close('update')">Ok</button>
        </div>
      </div>
      <div v-else-if="!updatePlanSent">
        <p class="mb-2 text-lg">By updating your subscription, your billing plan will be modified as follows:</p>
        <p v-if="showUpdateSubModal && userData.subs[0].plan.interval === 'year'" class="mb-4 text-lg">120.00€ / year &rarr; 20.00€ / month</p>
        <p v-else class="mb-4 text-lg">20.00€ / month &rarr; 120.00€ / year</p>
        <p class="mb-6">Upgrades will be prorated, while downgrades will generate a credit that is applied to the next invoice. Are you sure to proceed?</p>
        <div v-if="isSending" class="flex align-center justify-center gap-2">
          <v-progress-circular size="18" indeterminate="disable-shrink"></v-progress-circular>
        </div>
        <div v-else class="flex align-center justify-end w-full gap-2">
          <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="() => showUpdateSubModal = false">Back</button>
          <button class="px-2 py-1 bg-sky-500 rounded text-white" @click="updateSubscription">Update subscription</button>
        </div>
      </div>
      <div v-else>
        <p class="mb-2 text-lg">Your subscription plan was updated successfully!</p>
        <div class="flex align-center justify-center w-full gap-2">
          <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="close('update')">Ok</button>
        </div>
      </div>
    </div>
  </div>

</template>

<style scoped lang="scss">
#div-img img {
  width: auto;
  height: auto;
  max-width: fit-content;
}

/* width */
::-webkit-scrollbar {
  height: 7px;
  width: 7px;
}

/* Track */
::-webkit-scrollbar-track {
  border-radius: 10px;
}

/* Handle */
::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}

/* Handle on hover */
::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

@media all and (min-width:460px) {
  .mini-padding {
    padding-right: 0.75rem !important;
    padding-left: 0.75rem !important;
  }
}
</style>