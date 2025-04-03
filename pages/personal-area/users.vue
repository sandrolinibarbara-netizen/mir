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
  pending: 1,
  canceled: 1
});

// allUsersStore.fetchAllUsers();
allUsersStore.fetchActiveUsers();

const headers = [
  {title: '', key: 'avatar'},
  {title: 'Name', key: 'fullName', value: (data:any) => {
    if(data.type === 'Collector') {
      return `${data.userInfo.company}`
    } else {
      return `${data.userInfo.name + " " + data.userInfo.lastname}`
    }
    }},
  {title: 'Subscription', key:'subName', value: (data:any) => {
    if(data.type === 'Constructor') {
      return 'Instrument Maker'
    }
    return data.type
    }},
  // {title: 'Subscription status', key: "subStatus"},
  {title: 'Created', key: 'createdAt', value: (data:any) => {
    const date = useDateFormat(data.userInfo.createdAt, 'DD/MM/YYYY');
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
  if(!users.value.active.hasMore) return;
  page.value.active += 1;
  allUsersStore.fetchActiveUsers('next', page.value.active * itemsPerPage.value);
}

function fetchInactiveUsers(status: 'pending'|'canceled') {
  if((status === 'pending' && displayedPendingUsers.value.length > 0) || (status === 'canceled' && displayedCanceledUsers.value.length > 0)) return;
  allUsersStore.fetchInactiveUsers(status, page.value[status] - 1, itemsPerPage.value);
}

function prevInactive(status: 'pending'|'canceled') {
  if(page.value[status] === 1) return;
  page.value[status] -= 1;
  allUsersStore.fetchInactiveUsers(status, page.value[status] - 1, itemsPerPage.value, 'prev');
}

function nextInactive(status: 'pending'|'canceled') {
  if(users.value[status].total <= page.value[status] * itemsPerPage.value) return;
  page.value[status] += 1;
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

    <v-tabs-window v-model="tab" class="min-[840px]:w-2/3 w-full">
      <v-tabs-window-item :value=1>
        <div v-if="isLoading === true" class="text-9xl text-h-orange flex align-center justify-center pt-32 font-regular">
          <Loader/>
        </div>
        <div v-else class="w-full">
          <div>
            <p v-for="userSub in displayedActiveUsers" :key="userSub.userInfo.objectId">
              {{ userSub.userInfo.name }} {{ userSub.userInfo.lastname }}
            </p>
          </div>
          <button @click="prev">Prev</button>
          <button @click="next">Next</button>
        </div>
      </v-tabs-window-item>

      <v-tabs-window-item :value=2>
        <div v-if="isLoading === true" class="text-9xl text-h-orange flex align-center justify-center pt-32 font-regular">
          <Loader/>
        </div>
        <div v-else>
          <div>
            <p v-for="userSub in displayedPendingUsers" :key="userSub.user.objectId">
              {{ userSub.user.name }} {{ userSub.user.lastname }}
            </p>
            <button @click="prevInactive('pending')">Prev</button>
            <button @click="nextInactive('pending')">Next</button>
          </div>
        </div>
      </v-tabs-window-item>

      <v-tabs-window-item :value=3>
        <div v-if="isLoading === true" class="text-9xl text-h-orange flex align-center justify-center pt-32 font-regular">
          <Loader/>
        </div>
        <div v-else>
            <div>
              <p v-for="userSub in displayedCanceledUsers" :key="userSub.user.objectId">
                {{ userSub.user.name }} {{ userSub.user.lastname }}
              </p>
            </div>
          <button @click="prevInactive('canceled')">Prev</button>
          <button @click="nextInactive('canceled')">Next</button>
          </div>
      </v-tabs-window-item>
    </v-tabs-window>

<!--    <div v-else class="rounded pb-16">-->
<!--        <v-data-table-->
<!--            width="100%"-->
<!--            :items-per-page="itemsPerPage"-->
<!--            :headers="headers"-->
<!--            :items="users">-->
<!--          <template v-slot:item.avatar="{item}">-->
<!--            <div class="w-[50px] h-[50px] my-2">-->
<!--              <img class="w-[50px] h-[50px] rounded object-cover" :src="item.userInfo.avatar.url" :alt="item.userInfo.avatar.name"/>-->
<!--            </div>-->
<!--          </template>-->
<!--          <template v-slot:item.status="{item}">-->
<!--            <div>-->
<!--              <v-chip v-if="item.instruments.filter(el => el.deletionRequest === true).length === 0"-->
<!--                  :text="status(item)"-->
<!--                  :color="status(item) === '-' ? '#38bdf8' : '#f87171'"-->
<!--              ></v-chip>-->
<!--              <v-chip v-else-->
<!--                      text="Deletion Request"-->
<!--                      color="#f87171"-->
<!--              ></v-chip>-->
<!--            </div>-->
<!--          </template>-->
<!--          <template v-slot:item.subStatus="{item}">-->
<!--            <div>-->
<!--                <v-chip-->
<!--                    :text="item.isActive ? '&or;' : '&times;'"-->
<!--                    :color="item.isActive ? '#4ade80' : '#f87171'"-->
<!--                ></v-chip>-->
<!--            </div>-->
<!--          </template>-->
<!--        <template v-slot:item.actions="{item}">-->
<!--            <div>-->
<!--              <NuxtLink :to="`/personal-area/user/${item.userInfo.objectId}`">-->
<!--                <v-chip>-->
<!--                  &rarr;-->
<!--                </v-chip>-->
<!--              </NuxtLink>-->
<!--            </div>-->
<!--        </template>-->
<!--        </v-data-table>-->
<!--      </div>-->
  </div>
</template>

<style scoped lang="scss">

</style>