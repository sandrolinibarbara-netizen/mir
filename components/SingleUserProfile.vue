<script setup lang="ts">
  const router = useRoute();
  const id = router.params.id;

  const userStore = useUserStore();
  userStore.getAllUserInfo(id);
  const {userData, isLoading} = storeToRefs(userStore)
  console.log(userData.value)
  const defaultPic = new URL(`@/assets/images/DSC3566_a4798d69-8980-44b4-afe4-cce077825676.webp`, import.meta.url).href
  const userStatus = {status: ['Active', 'Disabled'], user: 'subbed'}
  const tab = ref();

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
</script>

<template>
  <section>
    <div v-if="isLoading === true">Loading...</div>
    <div v-else class="flex flex-col gap-4 py-16">
      <h3 class="font-regular text-3xl pb-4 pl-2">USER PROFILE</h3>
      <v-card class="w-full px-8 py-8 font-regular">
        <div class="flex gap-4">
          <img class="h-24 w-24 object-cover rounded" :src="userData.user.avatar?.url ? userData.user.avatar.url : defaultPic" alt="user-avatar"/>
          <div>
            <h4 class="font-bold pt-2">{{userData.user.company ?? userData.user.name + " " + userData.user.lastname}}</h4>
            <p class="text-sm">{{userData.type}}</p>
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

        <v-card title="Status" class="w-1/3 h-[150px]">
          <v-select :items="userStatus.status" v-model="userData.userStatus.name" class="w-[90%] mx-auto" :disabled=true>
          </v-select>
        </v-card>

        <v-tabs-window v-model="tab" class="w-2/3">
          <v-tabs-window-item :value=1>
            <v-card title="Info" >
              <table class="w-full">
                <tbody class="text-sm">
                <tr>
                  <td class="px-6">Picture</td>
                  <td><img class="h-12 w-12 object-cover rounded" :src="userData.user.avatar?.url ? userData.user.avatar.url : defaultPic" alt="user-avatar"/></td>
                </tr>
                <tr>
                  <td class="px-6">ID Card</td>
                  <td class="flex gap-2 py-4"><img class="h-12 w-12 object-cover rounded" :src="userData.user.idFront?.url ? userData.user.idFront.url : defaultPic" alt="user-avatar"/> <img class="h-12 w-12 object-cover rounded" :src="userData.user.idBack?.url ? userData.user.idBack.url : defaultPic" alt="user-avatar"/></td>
                </tr>
                <tr>
                  <td class="px-6">Subscription</td>
                  <td class="py-4">{{userData.type}}</td>
                </tr>
                <tr>
                  <td class="px-6">Name</td>
                  <td class="py-4">{{userData.user.company ?? userData.user.name + " " + userData.user.lastname}}</td>
                </tr>
                <tr>
                  <td class="px-6">Email</td>
                  <td class="py-4">{{userData.user.email}}</td>
                </tr>
                <tr>
                  <td class="px-6">Contact email</td>
                  <td class="py-4">{{userData.user.contactMail}}</td>
                </tr>
                <tr>
                  <td class="px-6">City</td>
                  <td class="py-4">{{userData.user.city}}</td>
                </tr>
                <tr>
                  <td class="px-6">Country</td>
                  <td class="py-4">{{userData.user.country}}</td>
                </tr>
                <tr>
                  <td class="px-6">Phone</td>
                  <td class="pt-4 pb-6">{{userData.user.phone}}</td>
                </tr>
                </tbody>
              </table>
            </v-card>
            <v-card title="Social media" class="mt-4">
              <div class="flex flex-col px-6 pb-6">
                <NuxtLink v-for="socialMedia in userData.socialMedia" :key="socialMedia.link" :to="socialMedia.link" class="">
                  {{socialMedia.link}}
                </NuxtLink>
              </div>
            </v-card>
          </v-tabs-window-item>

          <v-tabs-window-item :value=2>
            <v-card>
              <v-card-title class="w-full d-flex justify-between align-center px-6 py-6">
                <p class="inline-block">Instrument List</p>
                <NuxtLink to="/personal-area/new-instrument" class="flex gap-2 align-center rounded text-white text-sm px-3 bg-sky-600 inline-block py-2 font-regular w-fit">
                  <AddIcon/>
                  Add an instrument
                </NuxtLink>
              </v-card-title>
              <v-card-item>
                <v-data-table :items="userData.instruments" :headers="headers">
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
                      <NuxtLink :to="`/personal-area/profile/${id}/instrument/${item.objectId}`">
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
  </section>
</template>

<style scoped lang="scss">

</style>