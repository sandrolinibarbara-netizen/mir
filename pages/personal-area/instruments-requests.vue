<script setup lang="ts">
definePageMeta({
  layout: 'backoffice',
  middleware: 'admin'
});

const {data: instruments, status} = useLazyFetch('/api/instruments/pending');

const headers = [
  {title: '', key: 'preview'},
  {title: 'Name', key: 'name', value: 'name'},
  {title: 'Year', key:'year', value: 'year'},
  {title: 'Owner', key: 'fullName', value: (data:any) => {
      if(data.owner.collectionType || data.owner.collectionType === false) {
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
    <div v-if="status === 'pending'" class="text-9xl text-h-orange flex align-center justify-center pt-32 font-regular">
      <Loader/>
    </div>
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
                <NuxtLink :to="`/personal-area/user/${item.owner.objectId}/instrument/${item.objectId}?status=active`">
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