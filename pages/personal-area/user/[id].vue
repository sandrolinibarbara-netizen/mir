<script setup lang="ts">
definePageMeta({
  layout: 'backoffice'
})

  const userStore = useUserStore();
  const router = useRoute();
  const id = router.params.id;
  const accountStatus = ref(0);
  const items = ref([])
  const {data, status} = await useLazyFetch(`/api/single-user/${id}`, {
    method: 'post',
    body: {
      sessionToken: userStore.currentUser.token,
    },
    transform: (data) => {
      accountStatus.value = data.status.name;
      items.value = [{title: 'Active', props: {value: 'active'}}, {title: 'Disabled', props: {value: 'disabled'}}, {title: 'Pending', props: {value: 'pending'}}, {title: 'Approved', props: {value: 'approved'}},{title: 'Rejected', props: {value: 'rejected'}}]
      return data;
    }
  })
console.log(data)
  const companyName = computed(() => data.value.company ? data.value.company.toUpperCase() : null)
  const fullName = computed(() => data.value.name ? data.value.name.toUpperCase() + " " + data.value.lastname.toUpperCase() : null);
  const tab = ref();
  const updateMessage = ref(false)

function changeSelect(reset = false) {
    updateMessage.value = !updateMessage.value
    if(reset) {
      accountStatus.value = data.value.status.name
    }
}

async function changeStatus() {
    return await $fetch('/api/users/changeStatus', {
      method: 'post',
      body: {
        userId: id,
        sessionToken: userStore.currentUser.token,
        status: accountStatus.value
      }
    })
}
</script>

<template>
  <div v-if="status==='pending'">Loading...</div>
  <div v-else class="flex flex-col gap-4 py-16">
    <h3 class="font-regular text-3xl pb-4 pl-2">&lt; {{data.subType.toUpperCase()}} LIST / {{companyName ?? fullName}}</h3>
    <v-card class="w-full px-8 py-8 font-regular">
      <div class="flex gap-4">
        <div class="bg-grei w-24 h-24 rounded"></div>
        <div>
          <h4 class="font-bold pt-2">{{data.company ?? data.name + " " + data.lastname}}</h4>
          <p class="text-sm">{{data.subType}}</p>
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

      <v-card title="Status" class="w-1/3">
        <v-select @update:modelValue="changeSelect(false)" :items="items" v-model="accountStatus" class="w-[90%] mx-auto">
        </v-select>
        <div v-if="updateMessage" class="px-8 py-4 my-4 bg-red-500 rounded text-white w-[90%] mx-auto text-center" style="border: #fca5a5 solid 1px">
          <p>Are you sure you want to proceed?</p>
          <div class="flex gap-2 w-full justify-center">
            <button class="bg-slate-300 px-2 py-1 rounded">Ok</button>
            <button @click="changeSelect(true)" class="bg-slate-100 px-2 py-1 rounded">Cancel</button>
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
                  <td><div class="h-12 w-12 bg-grei rounded"></div></td>
                </tr>
                <tr>
                  <td class="px-6">ID Card</td>
                  <td class="flex gap-2 py-4"><div class="h-12 w-12 bg-grei rounded"></div> <div class="h-12 w-12 bg-grei rounded"></div></td>
                </tr>
                <tr>
                  <td class="px-6">Subscription</td>
                  <td class="py-4">{{data.subType}}</td>
                </tr>
                <tr>
                  <td class="px-6">Name</td>
                  <td class="py-4">{{data.company ?? data.name + " " + data.lastname}}</td>
                </tr>
                <tr>
                  <td class="px-6">Email</td>
                  <td class="py-4">{{data.contactMail}}</td>
                </tr>
                <tr>
                  <td class="px-6">City</td>
                  <td class="py-4">{{data.city}}</td>
                </tr>
                <tr>
                  <td class="px-6">Country</td>
                  <td class="py-4">{{data.country}}</td>
                </tr>
                <tr>
                  <td class="px-6">Phone</td>
                  <td class="py-4">{{data.phone}}</td>
                </tr>
              </tbody>
            </table>
          </v-card>
        </v-tabs-window-item>

        <v-tabs-window-item :value=2>
          <v-card title="Instruments list">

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