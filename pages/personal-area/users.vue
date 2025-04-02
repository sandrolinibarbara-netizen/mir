<script setup lang="ts">
import {useAllUsersStore} from "@/stores/Users";

definePageMeta({
    layout: 'backoffice',
    middleware: 'admin'
})
const allUsersStore = useAllUsersStore();
const {isLoading, users, errorMessage, hasMore} = storeToRefs(allUsersStore);

const itemsPerPage = ref(10);
const page = ref(1);

// allUsersStore.fetchAllUsers();
allUsersStore.getAllUsers();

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
  if(page.value === 1) return;
  page.value -= 1;
  allUsersStore.getAllUsers('prev', page.value * itemsPerPage.value);
}

function next() {
  if(!hasMore.value) return;
  page.value += 1;
  allUsersStore.getAllUsers('next', page.value * itemsPerPage.value);
}

</script>

<template>

  <div class="flex flex-col gap-4 py-16">
    <h3 class="font-regular text-3xl pb-4 pl-2">USERS LIST</h3>
    <div v-if="isLoading === true" class="text-9xl text-h-orange flex align-center justify-center pt-32 font-regular">
      <Loader/>
    </div>
    <button @click="prev">Prev</button>
    <button @click="next">Next</button>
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