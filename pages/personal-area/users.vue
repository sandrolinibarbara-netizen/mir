<script setup lang="ts">

definePageMeta({
    layout: 'backoffice'
})
const userStore = useUserStore();
const page = ref(1);
const itemsPerPage = ref(10)

if(!userStore.currentUser.id) {
  userStore.restoreSession({
    type: 'admin',
    values: [page.value, itemsPerPage.value]
  });
} else {
  userStore.getAllUsers(page.value, itemsPerPage.value);
}
const {allUsers, currentUser, isLoading} = storeToRefs(userStore);
console.log(currentUser)
const headers = [
  {title: 'Name', key: 'fullName', value: (data:any) => {
    if(data.company) {
      return `${data.company}`
    } else {
      return `${data.name + " " + data.lastname}`
    }
    }},
  {title: 'Subscription', value: 'role'},
  {title: 'Subscription status', key: "subStatus"},
  {title: 'Created', key: 'createdAt', value: (data:any) => {
    const date = useDateFormat(data.createdAt, 'DD/MM/YYYY');
    return date.value
    }},
  {title: 'Instruments status', key: 'status'},
  {title: 'Actions', key:'actions'}

]

function paginate(newPage:number) {
  page.value = newPage;
  userStore.getAllUsers(page.value, itemsPerPage.value)
}

function updateItems(newNum: number) {
  itemsPerPage.value = newNum
  userStore.getAllUsers(page.value, itemsPerPage.value)
}

function status(data) {
  for(let i=0; i < data.instruments.length; i++) {
    if(data.instruments[i].status.name !== 'Approved' && data.instruments[i].status.name !== 'Published') {
      return data.instruments[i].status.name;
    }
  }
  return "-"
}
</script>

<template>

  <div class="w-[75vw] mx-auto">
    <h3 class="font-regular text-3xl pt-16 pb-4 pl-2">USERS LIST</h3>
    <div class="rounded">
      <v-data-table-server
          width="100%"
          @update:page="paginate"
          @update:itemsPerPage="updateItems"
          :page="page"
          :loading="isLoading"
          :items-per-page="itemsPerPage"
          :items-length="allUsers.total"
          :headers="headers"
          :items="allUsers.users">
        <template v-slot:item.status="{item}">
          <div>
            <v-chip
                :text="status(item)"
                :color="status(item) === '-' ? '#38bdf8' : '#f87171'"
            ></v-chip>
          </div>
        </template>
        <template v-slot:item.subStatus="{item}">
          <div>
              <v-chip
                  :text="item.subActive[0].isActive ? '&or;' : '&times;'"
                  :color="item.subActive[0].isActive ? '#4ade80' : '#f87171'"
              ></v-chip>
          </div>
        </template>
      <template v-slot:item.actions="{item}">
          <div>
            <NuxtLink :to="`/personal-area/user/${item.objectId}`">
              <v-chip
              :text="item.objectId"
              ></v-chip>
            </NuxtLink>
          </div>
      </template>
      </v-data-table-server>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>