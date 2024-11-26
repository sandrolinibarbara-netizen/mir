<script setup lang="ts">
import {useAllUsersStore} from "@/stores/Users";

const router = useRoute();
const id = router.params.id;

const userStore = useUserStore();
const allUsersStore = useAllUsersStore();
const {users} = storeToRefs(allUsersStore);

const singleUser = users.value.filter(el => el.user.objectId === id)[0];
const defaultPic = new URL(`@/assets/images/DSC3566_a4798d69-8980-44b4-afe4-cce077825676.webp`, import.meta.url).href

const userStatus = ref(singleUser.userStatus.name === 'Pending'
    ? {status: ['Approved', 'Rejected', 'Pending'], user: 'temporary'}
    : singleUser.userStatus.name === 'Approved' || singleUser.userStatus.name === 'Rejected'
        ? {status: [singleUser.userStatus.name], user: 'deliberated'}
        : {status: ['Active', 'Disabled'], user: 'subbed'})

const accountStatus = ref(singleUser.userStatus.name);

const companyName = computed(() => singleUser.user.company ? singleUser.user.company.toUpperCase() : null)
const fullName = computed(() => singleUser.user.name ? singleUser.user.name.toUpperCase() + " " + singleUser.user.lastname.toUpperCase() : null);
const tab = ref();
const updateMessage = ref(false);
const disableButton = ref(false)

const headers = [
  {title: 'Name', key: 'name', value: 'name'},
  {title: 'Year', key:'year', value: 'yearOfConstruction'},
  {title: 'Created', key: 'createdAt', value: (data:any) => {
      const date = useDateFormat(data.createdAt, 'DD/MM/YYYY');
      return date.value
    }},
  {title: 'Instruments status', key: 'status'},
  {title: 'Actions', key:'actions'}

]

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
</script>

<template>
  <div class="flex flex-col gap-4 py-16">
    <h3 class="font-regular text-3xl pb-4 pl-2">&lt; {{singleUser.type.toUpperCase()}} LIST / {{companyName ?? fullName}}</h3>
    <v-card class="w-full px-8 py-8 font-regular">
      <div class="flex gap-4">
        <img class="h-24 w-24 object-cover rounded" :src="singleUser.user.avatar?.url ? singleUser.user.avatar.url : defaultPic" alt="user-avatar"/>
        <div>
          <h4 class="font-bold pt-2">{{singleUser.user.company ?? singleUser.user.name + " " + singleUser.user.lastname}}</h4>
          <p class="text-sm">{{singleUser.type}}</p>
        </div>
      </div>
      <v-tabs
          v-model="tab"
          align-tabs="start"
          class="mt-4"
      >
        <v-tab :value="1">Profile</v-tab>
        <v-tab :value="2">Instruments list</v-tab>
        <v-tab :value="3">Settings</v-tab>
        <v-tab :value="4">Subscription</v-tab>
        <v-tab :value="5">Download</v-tab>
      </v-tabs>
    </v-card>

    <div class="flex gap-4">

      <v-card title="Status" :class="`w-1/3 ${updateMessage ? 'h-[275px]' : 'h-[150px]'}`">
        <v-select :disabled="userStatus.user === 'subbed' || userStatus.user === 'deliberated'" :items="userStatus.status" v-model="accountStatus" @update:modelValue="changeSelect(false)" class="w-[90%] mx-auto">
        </v-select>
        <div v-if="updateMessage" class="px-8 py-4 my-4 bg-red-500 rounded text-white w-[90%] mx-auto text-center" style="border: #fca5a5 solid 1px">
          <p class="mb-2">Are you sure you want to proceed?</p>
          <div v-if="!disableButton" class="flex gap-2 w-full justify-center">
            <button @click="confirmStatus" class="bg-slate-300 text-slate-950 px-2 py-1 rounded">Ok</button>
            <button @click="changeSelect(true)" class="bg-slate-500 text-white px-2 py-1 rounded">Cancel</button>
          </div>
          <div v-else class="flex gap-2 w-full justify-center">
            <button type="button" class="rounded px-4 py-2 bg-gray-200" disabled>
              <v-progress-circular size="15" indeterminate="disable-shrink"></v-progress-circular>
            </button>
          </div>
        </div>
      </v-card>

      <v-tabs-window v-model="tab" class="w-2/3">
        <v-tabs-window-item :value=1>
          <v-card title="Info" >
            <table class="w-full">
              <tbody class="text-sm">
              <tr>
                <td class="px-6">Picture</td>
                <td><img class="h-12 w-12 object-cover rounded" :src="singleUser.user.avatar?.url ? singleUser.user.avatar.url : defaultPic" alt="user-avatar"/></td>
              </tr>
              <tr>
                <td class="px-6">ID Card</td>
                <td class="flex gap-2 py-4"><img class="h-12 w-12 object-cover rounded" :src="singleUser.user.idFront?.url ? singleUser.user.idFront.url : defaultPic" alt="user-avatar"/> <img class="h-12 w-12 object-cover rounded" :src="singleUser.user.idBack?.url ? singleUser.user.idBack.url : defaultPic" alt="user-avatar"/></td>
              </tr>
              <tr>
                <td class="px-6">Subscription</td>
                <td class="py-4">{{singleUser.type}}</td>
              </tr>
              <tr>
                <td class="px-6">Name</td>
                <td class="py-4">{{singleUser.user.company ?? singleUser.user.name + " " + singleUser.user.lastname}}</td>
              </tr>
              <tr>
                <td class="px-6">Contact email</td>
                <td class="py-4">{{singleUser.user.contactMail}}</td>
              </tr>
              <tr>
                <td class="px-6">City</td>
                <td class="py-4">{{singleUser.user.city}}</td>
              </tr>
              <tr>
                <td class="px-6">Country</td>
                <td class="py-4">{{singleUser.user.country}}</td>
              </tr>
              <tr>
                <td class="px-6">Phone</td>
                <td class="py-4">{{singleUser.user.phone}}</td>
              </tr>
              </tbody>
            </table>
          </v-card>
          <v-card title="Social media" class="mt-4">
            <div class="flex flex-col px-6 pb-6">
              <NuxtLink v-for="socialMedia in singleUser.socialMedia" :key="socialMedia.link" :to="socialMedia.link" class="">
                {{socialMedia.link}}
              </NuxtLink>
            </div>
          </v-card>
        </v-tabs-window-item>

        <v-tabs-window-item :value=2>
          <v-card>
            <v-card-title class="w-full d-flex justify-between align-center px-6 py-6">
              <p class="inline-block">Instrument List</p>
            </v-card-title>
            <v-card-item>
              <v-data-table :items="singleUser.instruments" :headers="headers">
                <template v-slot:item.status="{item}">
                  <div>
                    <v-chip
                        :text="item.status.name"
                        :color="item.status.name === 'Approved' || item.status.name === 'Published' ? '#4ade80' : '#f87171'"
                    ></v-chip>
                  </div>
                </template>
                <template v-slot:item.actions="{item}">
                  <div>
                    <NuxtLink :to="`/personal-area/user/${id}/instrument/${item.objectId}`">
                      <v-chip>
                        &rarr;
                      </v-chip>
                    </NuxtLink>
                  </div>
                </template>
              </v-data-table>
            </v-card-item>
          </v-card>
        </v-tabs-window-item>

        <v-tabs-window-item :value=3>
          <v-card title="Settings" >

          </v-card>
        </v-tabs-window-item>

        <v-tabs-window-item :value=4>
          <v-card title="Subscription">

          </v-card>
        </v-tabs-window-item>
        <v-tabs-window-item :value=5>
          <v-card title="Download">

          </v-card>
        </v-tabs-window-item>
      </v-tabs-window>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>