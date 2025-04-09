<script setup lang="ts">
import {useAllUsersStore} from "@/stores/Users";

definePageMeta({
    layout: 'backoffice',
    middleware: 'admin'
})
const allUsersStore = useAllUsersStore();
const {isLoading, users, errorMessage, displayedActiveUsers, displayedPendingUsers, displayedCanceledUsers} = storeToRefs(allUsersStore);

const tab = ref();
const itemsPerPage = ref(10);
const page = ref({
  active: 1,
  pending: users.value.pending.currentPage,
  canceled: users.value.canceled.currentPage
});

// allUsersStore.fetchAllUsers();
allUsersStore.fetchActiveUsers();

const headersActive = [
  {title: '', key: 'avatar'},
  {title: 'Name', key: 'fullName', value: (data:any) => {
    if(data.metadata.sub_name === 'Collector') {
      return `${data.userInfo.company}`
    } else {
      return `${data.userInfo.name + " " + data.userInfo.lastname}`
    }
    }},
  {title: 'Subscription', key:'subName', value: (data:any) => {
    return data.metadata.sub_name
    }},
  // {title: 'Subscription status', key: "subStatus"},
  {title: 'Created', key: 'createdAt', value: (data:any) => {
    const date = useDateFormat(data.userInfo.createdAt, 'DD/MM/YYYY');
    return date.value
    }},
  {title: 'Instruments status', key: 'status'},
  {title: 'Actions', key:'actions'}
]

const headersPending = [
  {title: '', key: 'avatar'},
  {title: 'Name', key: 'fullName', value: (data:any) => {
      if(data.type === 'Collector') {
        return `${data.user.company}`
      } else {
        return `${data.user.name + " " + data.user.lastname}`
      }
    }},
  {title: 'Subscription', key:'subName', value: (data:any) => {
      return data.type
    }},
  {title: 'Created', key: 'createdAt', value: (data:any) => {
      const date = useDateFormat(data.user.createdAt, 'DD/MM/YYYY');
      return date.value
    }},
  {title: 'User status', key: 'userStatus'},
  {title: 'Actions', key:'actions'}
]

const headersCanceled = [
  {title: '', key: 'avatar'},
  {title: 'Name', key: 'fullName', value: (data:any) => {
      if(data.type === 'Collector') {
        return `${data.user.company}`
      } else {
        return `${data.user.name + " " + data.user.lastname}`
      }
    }},
  {title: 'Subscription', key:'subName', value: (data:any) => {
      return data.type
    }},
  // {title: 'Subscription status', key: "subStatus"},
  {title: 'Created', key: 'createdAt', value: (data:any) => {
      const date = useDateFormat(data.user.createdAt, 'DD/MM/YYYY');
      return date.value
    }},
  {title: 'Instruments status', key: 'status'},
  {title: 'Actions', key:'actions'}
]

function status(data:any) {
  for(let i=0; i < data.instruments.length; i++) {
    if(data.instruments[i].status.name !== 'Approved' && data.instruments[i].status.name !== 'Published') {
      return data.instruments[i].status.name;
    }
  }
  return "-"
}

function prev() {
  if(page.value.active === 1) return;
  page.value.active -= 1;
  allUsersStore.fetchActiveUsers('prev', page.value.active * itemsPerPage.value);
}

function next() {
  if(!users.value.active.hasMore && users.value.active.infos.length <= page.value.active * itemsPerPage.value) return;
  page.value.active += 1;
  console.log(page.value.active);
  allUsersStore.fetchActiveUsers('next', page.value.active * itemsPerPage.value);
}

function fetchInactiveUsers(status: 'pending'|'canceled') {
  if((status === 'pending' && displayedPendingUsers.value.length > 0) || (status === 'canceled' && displayedCanceledUsers.value.length > 0)) return;
  allUsersStore.fetchInactiveUsers(status, page.value[status] - 1, itemsPerPage.value);
}

function prevInactive(status: 'pending'|'canceled') {
  if(page.value[status] === 1) return;
  page.value[status] -= 1;
  console.log(page.value[status])
  allUsersStore.fetchInactiveUsers(status, page.value[status] - 1, itemsPerPage.value, 'prev');
}

function nextInactive(status: 'pending'|'canceled') {
  if(users.value[status].total <= page.value[status] * itemsPerPage.value) return;
  page.value[status] += 1;
  console.log(page.value[status])
  allUsersStore.fetchInactiveUsers(status, page.value[status] - 1, itemsPerPage.value, 'next');
}

</script>

<template>

  <div class="flex flex-col gap-4 py-16">
    <h3 class="font-regular text-3xl pb-4 pl-2">USERS LIST</h3>
    <v-tabs
        v-model="tab"
        align-tabs="start"
        class="mt-4"
    >
      <v-tab :value="1">Active users</v-tab>
      <v-tab :value="2" @click="fetchInactiveUsers('pending')">Pending users</v-tab>
      <v-tab :value="3" @click="fetchInactiveUsers('canceled')">Canceled users</v-tab>
    </v-tabs>

    <v-tabs-window v-model="tab" class="w-full">
      <v-tabs-window-item :value=1>
        <div v-if="isLoading === true" class="text-9xl text-h-orange flex align-center justify-center pt-32 font-regular">
          <Loader/>
        </div>
        <div v-else class="rounded pb-16 w-full">
                    <v-data-table
                        width="100%"
                        :items-per-page="itemsPerPage"
                        :headers="headersActive"
                        :items="displayedActiveUsers"
                        :hide-default-footer="true"
                    >
                      <template v-slot:item.avatar="{item}">
                        <div class="w-[50px] h-[50px] my-2">
                          <img class="w-[50px] h-[50px] rounded object-cover" :src="item.userInfo.avatar.url" :alt="item.userInfo.avatar.name"/>
                        </div>
                      </template>
                      <template v-slot:item.status="{item}">
                        <div>
                          <v-chip v-if="item.userInfo.instruments.filter(el => el.deletionRequest === true).length === 0"
                              :text="status(item.userInfo)"
                              :color="status(item.userInfo) === '-' ? '#38bdf8' : '#f87171'"
                          ></v-chip>
                          <v-chip v-else
                                  text="Deletion Request"
                                  color="#f87171"
                          ></v-chip>
                        </div>
                      </template>

                      <template v-slot:item.actions="{item}">
                          <div>
                            <NuxtLink :to="`/personal-area/user/${item.userInfo.objectId}?status=active`">
                              <v-chip>
                                &rarr;
                              </v-chip>
                            </NuxtLink>
                          </div>
                      </template>
                      <template v-slot:bottom>
                        <div class="p-7 flex gap-8 align-center justify-end w-full rounded-b">
                          <button @click="prev"><Previous/></button>
                          <button @click="next"><Next/></button>
                        </div>
                      </template>
                    </v-data-table>
                </div>
      </v-tabs-window-item>

      <v-tabs-window-item :value=2>
        <div v-if="isLoading === true" class="text-9xl text-h-orange flex align-center justify-center pt-32 font-regular">
          <Loader/>
        </div>
        <div v-else-if="tab !== 2"></div>
        <div v-else class="rounded pb-16 w-full">
          <v-data-table
              width="100%"
              :items-per-page="itemsPerPage"
              :headers="headersPending"
              :items="displayedPendingUsers"
              :hide-default-footer="true"
          >
            <template v-slot:item.avatar="{item}">
              <div class="w-[50px] h-[50px] my-2">
                <img class="w-[50px] h-[50px] rounded object-cover" :src="item.user.avatar.url" :alt="item.user.avatar.name"/>
              </div>
            </template>
            <template v-slot:item.userStatus="{item}">
              <div>
                <v-chip v-if="item.userStatus.name === 'Pending'"
                        text="Pending"
                        color="#38bdf8"
                ></v-chip>
                <v-chip v-else-if="item.userStatus.name === 'Rejected'"
                        text="Rejected"
                        color="#f87171"
                ></v-chip>
                <v-chip v-else
                        text="Approved"
                        color="#4ade80"
                ></v-chip>
              </div>
            </template>

            <template v-slot:item.actions="{item}">
              <div>
                <NuxtLink :to="`/personal-area/user/${item.user.objectId}?status=pending`">
                  <v-chip>
                    &rarr;
                  </v-chip>
                </NuxtLink>
              </div>
            </template>
            <template v-slot:bottom>
              <div class="p-7 w-full flex gap-8 align-center justify-end rounded-b">
                <button @click="prevInactive('pending')"><Previous/></button>
                <button @click="nextInactive('pending')"><Next/></button>
              </div>
            </template>
          </v-data-table>
        </div>
      </v-tabs-window-item>

      <v-tabs-window-item :value=3>
        <div v-if="isLoading === true" class="text-9xl text-h-orange flex align-center justify-center pt-32 font-regular">
          <Loader/>
        </div>
        <div v-else-if="tab !== 3"></div>
        <div v-else class="rounded pb-16 w-full">
          <v-data-table
              width="100%"
              :items-per-page="itemsPerPage"
              :headers="headersCanceled"
              :items="displayedCanceledUsers"
              :hide-default-footer="true"
          >
            <template v-slot:item.avatar="{item}">
              <div class="w-[50px] h-[50px] my-2">
                <img class="w-[50px] h-[50px] rounded object-cover" :src="item.user.avatar.url" :alt="item.user.avatar.name"/>
              </div>
            </template>
            <template v-slot:item.status="{item}">
              <div>
                <v-chip v-if="item.instruments.filter(el => el.deletionRequest === true).length === 0"
                        :text="status(item)"
                        :color="status(item) === '-' ? '#38bdf8' : '#f87171'"
                ></v-chip>
                <v-chip v-else
                        text="Deletion Request"
                        color="#f87171"
                ></v-chip>
              </div>
            </template>

            <template v-slot:item.actions="{item}">
              <div>
                <NuxtLink :to="`/personal-area/user/${item.user.objectId}?status=canceled`">
                  <v-chip>
                    &rarr;
                  </v-chip>
                </NuxtLink>
              </div>
            </template>
            <template v-slot:bottom>
              <div class="p-7 w-full flex gap-8 align-center justify-end rounded-b">
                <button @click="prevInactive('canceled')"><Previous/></button>
                <button @click="nextInactive('canceled')"><Next/></button>
              </div>
            </template>
          </v-data-table>
        </div>
      </v-tabs-window-item>
    </v-tabs-window>
  </div>
</template>

<style scoped lang="scss">

</style>