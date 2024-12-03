<script setup lang="ts">
definePageMeta({
  layout: 'backoffice',
  middleware: ['backoffice']
});

  const topInstrumentsChecks = ref([]);

  const {data: instruments, status} = useLazyFetch('/api/instruments/top', {
    transform: (data) => {
      data.forEach(el => {
        topInstrumentsChecks.value.push({objectId: el.objectId, top: el.topInstrument});
      })
      return data;
    }
  });
console.log(topInstrumentsChecks)

const headers = [
  {title: 'Top', key: 'top'},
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
]

function log() {
  console.log(topInstrumentsChecks.value)
}

function reset() {
  instruments.value.forEach((el, i) => {
    topInstrumentsChecks.value[i].top = el.topInstrument
  })
}
</script>

<template>
  <div v-if="status === 'pending'">Loading...</div>
  <v-card v-else>
    <v-card-title class="w-full d-flex justify-between align-center px-6 py-6">
      <p class="inline-block">Instrument List</p>
    </v-card-title>
    <v-card-item>
      <v-data-table :items="instruments" :headers="headers">
        <template v-slot:item.top="{item, index}">
          <input type="checkbox" :checked="item.topInstrument" :id="item.objectId" v-model="topInstrumentsChecks[index].top"/>
        </template>
        <template v-slot:item.preview="{item}">
          <div class="w-[50px] h-[50px] my-2">
            <img class="w-[50px] h-[50px] rounded object-cover" :src="item.previewImage.url" alt="instrument-preview"/>
          </div>
        </template>
      </v-data-table>
      <div class="flex gap-2 w-full justify-end">
        <button class="bg-slate-300 text-slate-950 rounded px-2 py-1 text-sm" @click="reset">Reset</button>
        <button class="bg-sky-600 text-white rounded px-2 py-1 text-sm" @click="log">Save changes</button>
      </div>
    </v-card-item>
  </v-card>
</template>

<style scoped lang="scss">

</style>