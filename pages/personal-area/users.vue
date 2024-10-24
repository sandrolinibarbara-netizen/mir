<script setup lang="ts">
definePageMeta({
    layout: 'backoffice'
})

const isLoading = ref(true);
const data = ref();
const total = ref(0)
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
  }

]
async function loadUsers() {
    try {
      isLoading.value = true;
      const {data: users} = await useFetch('/api/users/all');
        console.log(users.value)
        data.value = users.value;
        total.value = users.value.length;
        isLoading.value = false;
    } catch(error) {
      console.log(error)
    }
  }
</script>

<template>
  <div class="w-[70vw] m-auto rounded">
    <v-data-table-server
        width="100%"
        @update:options="loadUsers"
        :loading="isLoading"
        :items-per-page="10"
        :items-length="total"
        :headers="headers"
        :items="data">
    </v-data-table-server>
  </div>
</template>

<style scoped lang="scss">

</style>