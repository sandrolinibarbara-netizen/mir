<script setup lang="ts">
import {useAllUsersStore} from "@/stores/Users";
import Slideshow from "@/components/Slideshow.vue";
const router = useRoute();
const id = router.params.id;

const userStore = useUserStore();
const allUsersStore = useAllUsersStore();
// allUsersStore.getOldSubs(id);
allUsersStore.getUserSubs(id);
const {users, isLoading} = storeToRefs(allUsersStore);

const singleUser = users.value.filter(el => el.user.objectId === id)[0];

const defaultPic = new URL(`@/assets/images/DSC3566_a4798d69-8980-44b4-afe4-cce077825676.webp`, import.meta.url).href
console.log(singleUser)
const userStatus = ref(singleUser.userStatus.name === 'Pending'
    ? {status: ['Approved', 'Rejected', 'Pending'], user: 'temporary'}
    : singleUser.userStatus.name === 'Approved' || singleUser.userStatus.name === 'Rejected'
        ? {status: [singleUser.userStatus.name], user: 'deliberated'}
        : {status: ['Active', 'Canceled', 'Disabled'], user: 'subbed'})

const accountStatus = ref(singleUser.userStatus.name);

const companyName = computed(() => singleUser.user.company ? singleUser.user.company.toUpperCase() : null)
const fullName = computed(() => singleUser.user.name ? singleUser.user.name.toUpperCase() + " " + singleUser.user.lastname.toUpperCase() : null);
const workshopRep = computed(() => {
  switch(singleUser.type) {
    case 'Constructor':
      return {
        secondaryTitle: 'Workshop',
        secondaryData: singleUser.user.company ? singleUser.user.company : '-'
      }
    case 'Collector' :
      return {
        secondaryTitle: 'Representative',
        secondaryData: singleUser.user.name + " " + singleUser.user.lastname
      }
    default:
      return undefined;
  }
})
const tab = ref();
const updateMessage = ref(false);
const disableButton = ref(false);
const slideshow = ref(null);
const showModal = ref({show: false, id:'', message: ''});
const isSending = ref(false);
const confirmedDeletion = ref(false);
const toggleModal = (i:number) => {
  slideshow.value.toggleModal(i)
}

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
  {title: 'Status', key: 'status', value: 'status'}
]

const windowWidth = ref(window?.innerWidth);
onMounted(() => {
  window.addEventListener('resize', () => {
    windowWidth.value = window.innerWidth;
  });
});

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
function changeSelect(reset = false) {
  console.log(accountStatus.value)
  if(accountStatus.value !== singleUser.userStatus.name) {
    updateMessage.value = true
  } else {
    updateMessage.value = false
  }
  if(reset) {
    accountStatus.value = singleUser.userStatus.name;
    updateMessage.value = false
  }
}
async function confirmStatus() {
  disableButton.value = true;
  await $fetch('/api/users/confirmStatus', {
    method: 'post',
    body: {
      userId: id,
      sessionToken: userStore.currentUser.token,
      status: accountStatus.value
    }
  })
  updateMessage.value = false;
  disableButton.value = false;
  userStatus.value.user = 'deliberated';
}
function requestDeletion(id:string, message:string) {
  showModal.value.show = true;
  showModal.value.id = id;
  showModal.value.message = message;
}
function hideModal() {
  showModal.value.show = false;
  showModal.value.id = '';
  showModal.value.message = '';
  confirmedDeletion.value = false;
}
function confirmDeletion(id:string, user:string) {
  isSending.value = true;
  allUsersStore.deleteInstrument(id, user);
  isSending.value = false;
  confirmedDeletion.value = true;
}
</script>

<template>
  <Slideshow :data=singleUser type='user' ref="slideshow"/>
  <div class="flex flex-col gap-4 py-16">
    <div class="w-full">
      <BackButton content="Back" :back="true"/>
    </div>
    <h3 class="font-regular text-3xl pb-4 pl-2">
      <button @click="$router.back()">&lt;</button>
      {{singleUser.type.toUpperCase()}} LIST / {{singleUser.type === 'Collector' ? companyName : fullName}}</h3>
    <v-card class="w-full px-8 py-8 font-regular">
      <div class="flex gap-4">
        <img class="h-24 w-24 object-cover rounded" :src="singleUser.user.avatar?.url ? singleUser.user.avatar.url : defaultPic" alt="user-avatar"/>
        <div>
          <h4 class="font-bold pt-2">{{singleUser.type === 'Collector' ? singleUser.user.company : singleUser.user.name + " " + singleUser.user.lastname}}</h4>
          <p class="text-sm">{{singleUser.type === 'Constructor' ? 'Maker' : singleUser.type}}</p>
        </div>
      </div>
      <v-tabs
          v-model="tab"
          align-tabs="start"
          class="mt-4"
      >
        <v-tab :value="1">Profile</v-tab>
        <v-tab v-if="singleUser.type !== 'Visitor'" :value="2">Instruments list</v-tab>
        <v-tab v-if="accountStatus !== 'Approved' && accountStatus !== 'Pending' && accountStatus !== 'Rejected'" :value="3">Subscription</v-tab>
      </v-tabs>
    </v-card>

    <div class="flex flex-col-reverse gap-4 min-[840px]:flex-row">

      <v-card title="Status" class="min-[840px]:w-1/3 w-full h-fit">
        <v-select :disabled="userStatus.user === 'subbed' || userStatus.user === 'deliberated'" :items="userStatus.status" v-model="accountStatus" @update:modelValue="changeSelect(false)" class="w-[90%] mx-auto mb-7">
        </v-select>
        <div v-if="updateMessage" class="px-8 py-4 my-4 rounded text-slate-950 w-[90%] mx-auto text-center" style="border: #0284C7 solid 1px">
          <p class="mb-2">Are you sure you want to proceed?</p>
          <div v-if="!disableButton" class="flex gap-2 w-full justify-center">
            <button @click="changeSelect(true)" class="bg-slate-200 text-slate-950 px-2 py-1 rounded">Cancel</button>
            <button @click="confirmStatus" class="bg-sky-600 text-white px-2 py-1 rounded">Ok</button>
          </div>
          <div v-else class="flex gap-2 w-full justify-center">
            <button type="button" class="rounded px-4 py-2 bg-gray-200" disabled>
              <v-progress-circular size="15" indeterminate="disable-shrink"></v-progress-circular>
            </button>
          </div>
        </div>
      </v-card>

      <v-tabs-window v-model="tab" class="min-[840px]:w-2/3 w-full">
        <v-tabs-window-item :value=1>
          <v-card title="Info" style="z-index: 50">
            <table class="w-full">
              <tbody class="text-sm">
              <tr>
                <td class="px-6">Picture</td>
                <td>
                  <button @click="toggleModal(2)">
                    <img class="h-12 w-12 object-cover rounded" :src="singleUser.user.avatar?.url ? singleUser.user.avatar.url : defaultPic" alt="user-avatar"/>
                  </button>
                </td>
              </tr>
              <tr v-if="singleUser.user.logo">
                <td class="px-6">Logo</td>
                <td>
                  <button @click="toggleModal(3)">
                    <img class="h-12 w-12 object-cover rounded" :src="singleUser.user.logo.url" alt="company-logo"/>
                  </button>
                </td>
              </tr>
              <tr>
                <td class="px-6">ID Card</td>
                <td class="flex gap-2 py-4">
                  <button @click="toggleModal(0)">
                    <img class="h-12 w-12 object-cover rounded" :src="singleUser.user.idFront?.url ? singleUser.user.idFront.url : defaultPic" alt="user-idFront"/>
                  </button>
                  <button @click="toggleModal(1)">
                    <img class="h-12 w-12 object-cover rounded" :src="singleUser.user.idBack?.url ? singleUser.user.idBack.url : defaultPic" alt="user-idBack"/>
                  </button>
                </td>
              </tr>
              <tr>
                <td class="px-6">Name</td>
                <td class="py-4">{{
                    singleUser.type === 'Constructor' || singleUser.type === 'Visitor'
                        ?  singleUser.user.name + " " + singleUser.user.lastname
                        : singleUser.user.company
                  }}</td>
              </tr>
              <tr v-if="singleUser.type === 'Collector'">
                <td class="px-6">Collection type</td>
                <td class="py-4">{{singleUser.user.collectionType === false ? 'Private' : 'Public'}}</td>
              </tr>
              <tr v-if="workshopRep">
                <td class="px-6">{{workshopRep.secondaryTitle}}</td>
                <td class="py-4">{{workshopRep.secondaryData}}</td>
              </tr>
              <tr>
                <td class="px-6">Subscription</td>
                <td class="py-4">{{singleUser.type === 'Constructor' ? 'Maker' : singleUser.type}}</td>
              </tr>
              <tr>
                <td class="px-6">Contact email</td>
                <td class="py-4">{{singleUser.user.contactMail ?? '-'}}</td>
              </tr>
              <tr>
                <td class="px-6">City</td>
                <td class="py-4">{{singleUser.user.city ?? '-'}}</td>
              </tr>
              <tr>
                <td class="px-6">Country</td>
                <td class="py-4">{{singleUser.user.country ?? '-'}}</td>
              </tr>
              <tr>
                <td class="px-6">Phone</td>
                <td class="py-4">{{singleUser.user.phone ?? '-'}}</td>
              </tr>
              <tr>
                <td class="px-6">Bio</td>
                <td class="py-4 pr-6">{{singleUser.user.bio ?? '-'}}</td>
              </tr>
              </tbody>
            </table>
          </v-card>
          <v-card v-if="singleUser.socialMedia.length > 0" title="Social media" class="mt-4">
            <div class="flex flex-col px-6 pb-6">
              <NuxtLink v-for="socialMedia in singleUser.socialMedia" :key="socialMedia.link" :to="socialMedia.link" class="" target="_blank">
                {{socialMedia.link}}
              </NuxtLink>
            </div>
          </v-card>
        </v-tabs-window-item>
        <v-tabs-window-item v-if="singleUser.type !== 'Visitor'" :value=2>
          <v-card>
            <v-card-title class="w-full d-flex justify-between align-center px-6 py-6">
              <p class="inline-block">Instrument List</p>
            </v-card-title>
            <v-card-item>
              <v-data-table :items="singleUser.instruments" :headers="headers">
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
                    <NuxtLink :to="`/personal-area/user/${id}/instrument/${item.objectId}`">
                      <v-chip>
                        &rarr;
                      </v-chip>
                    </NuxtLink>
                    <button v-if="item.deletionRequest" @click="requestDeletion(item.objectId, item.deletionMessage)">
                      <v-chip>
                        <Trash/>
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
                :items="singleUser.subs"
                 class="px-4">
              <template v-slot:item.subType="{item, index}">
                <div>
                  <p :class="`${index === 0 ? 'text-slate-950' : 'text-slate-300'}`">{{ item.metadata.sub_name }}</p>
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
                  <v-chip v-if="!item.deletionRequest"
                      :text="capitalFirst(item.status)"
                      :color="selectStatusColor(item.status, index)"
                  ></v-chip>
                  <v-chip v-else
                      text="Deletion Request"
                      color="#f87171"
                  ></v-chip>
                </div>
              </template>
            </v-data-table>
          </v-card>
        </v-tabs-window-item>
      </v-tabs-window>
    </div>
  </div>

  <div id="modal-request" :class="`${showModal.show ? '' : 'hidden'} w-full h-full flex flex-col align-center justify-center fixed top-0 left-0 bg-slate-800/50`" style="z-index:90">
    <div v-if="!confirmedDeletion" class="rounded bg-white shadow-lg p-8 w-[600px] flex flex-col align-center justify-center">
      <div class="w-100">
        <p>{{singleUser.user.name + " " + singleUser.user.lastname}} would like to remove this instrument from the archive.<br/>
        Here's the reason for the request:</p>
        <div class="bg-gray-100 p-2 rounded my-4">{{showModal.message}}</div>
        <h6 class="text-lg">Do you want to proceed?<br/></h6>
        <p class="mb-6">Please remember that this action is IRREVERSIBLE.</p>
      </div>
      <div v-if="isSending" class="flex align-center justify-center gap-2 w-full">
        <v-progress-circular size="18" indeterminate="disable-shrink"></v-progress-circular>
      </div>
      <div v-else class="flex align-center justify-end gap-2 w-full">
        <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="hideModal">No</button>
        <button class="px-2 py-1 bg-sky-600 rounded text-white" @click="confirmDeletion(showModal.id, singleUser.user.objectId)">Yes</button>
      </div>
    </div>
    <div v-else class="rounded bg-white shadow-lg p-8 w-[600px] flex flex-col align-center justify-center">
      <div>
        <h5 class="mb-2 text-lg">The instrument has been removed.</h5>
        <p class="mb-6">The instrument and all its related content has been permanently deleted.</p>
      </div>
      <div class="flex align-center justify-end gap-2 w-full">
        <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="hideModal">Back</button>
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
</style>