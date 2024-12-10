<script setup lang="ts">
import {navigate} from "@/composables/navigate";

definePageMeta({
  layout: 'backoffice',
});
const userStore = useUserStore();
const {currentUser} = storeToRefs(userStore);
if(currentUser.value.role !== 'Admin') {
  navigate('/permission-denied');
}
const {data: instruments, status} = useLazyFetch('/api/instruments/pending');
const headers = [
  {title: '', key: 'preview'},
  {title: 'Name', key: 'name', value: 'name'},
  {title: 'Year', key:'year', value: 'yearOfConstruction'},
  {title: 'Owner', key: 'fullName', value: (data:any) => {
      if(data.owner.company) {
        return `${data.owner.company}`
      } else {
        return `${data.owner.name + " " + data.owner.lastname}`
      }
    }},
  {title: 'Created', key: 'createdAt', value: (data:any) => {
      const date = useDateFormat(data.createdAt, 'DD/MM/YYYY');
      return date.value
    }},
  {title: 'Actions', key:'actions'}
]

</script>

<template>
  <div class="flex flex-col gap-4 py-16">
    <h3 class="font-regular text-3xl pb-4 pl-2">INSTRUMENTS REQUESTS</h3>
    <div v-if="status === 'pending'">Loading...</div>
    <div v-else>
      <div class="rounded-t pb-16">
          <v-data-table :items="instruments" :headers="headers">
            <template v-slot:item.preview="{item}">
              <div class="w-[50px] h-[50px] my-2">
                <img class="w-[50px] h-[50px] rounded object-cover" :src="item.previewImage.url" alt="instrument-preview"/>
              </div>
            </template>
            <template v-slot:item.actions="{item}">
              <div>
                <NuxtLink :to="`/personal-area/user/${item.owner.objectId}/instrument/${item.objectId}`">
                  <v-chip>
                    &rarr;
                  </v-chip>
                </NuxtLink>
              </div>
            </template>
          </v-data-table>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>