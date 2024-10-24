<script setup lang="ts">

definePageMeta({
    layout: 'backoffice'
})

const userStore = useUserStore();
const page = ref(1);
const itemsPerPage = ref(5)
userStore.getAllUsers(page.value, itemsPerPage.value);
const {allUsers, isLoading} = storeToRefs(userStore);

const headers = [
  {title: 'Name', key: 'fullName', value: (data:any) => {
    if(data.company) {
      return `${data.company}`
    } else {
      return `${data.name + " " + data.lastname}`
    }
    }},
  {title: 'Subscription', value: 'role'},
  {title: 'Subscription status', key: "subStatus", value: (data:any) => {
      for(let i=0; i < data.subActive.length; i++) {
        if(data.subActive[i].isActive) {
          return "V";
        }
      }
      return "X"
    }
  },
  {title: 'Created', value: 'createdAt'},
  {title: 'Instruments status', key: 'status', value: (data:any) => {
      for(let i=0; i < data.instruments.length; i++) {
        if(data.instruments[i].status.name !== 'Approved' && data.instruments[i].status.name !== 'Published') {
          return data.instruments[i].status.name;
        }
      }
      return "-"
    }
  },
  {title: 'Actions', key:'actions', value: (data:any) => 'GO'}

]

function paginate(newPage:number) {
  page.value = newPage;
  userStore.getAllUsers(page.value, itemsPerPage.value)
}

function updateItems(newNum: number) {
  itemsPerPage.value = newNum
  userStore.getAllUsers(page.value, itemsPerPage.value)
}
</script>

<template>
  <div class="w-[75vw] m-auto rounded">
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
    </v-data-table-server>
  </div>
</template>

<style scoped lang="scss">

</style>