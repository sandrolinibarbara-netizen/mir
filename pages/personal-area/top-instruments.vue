<script setup lang="ts">
definePageMeta({
  layout: 'backoffice',
  middleware: 'admin'
});
  const userStore = useUserStore();
  const topInstrumentsChecks = ref([]);
  const displayed = ref([]);
  const types = ref([]);
  const disabled = ref(true);

  const itemsPerPage = ref(10);
  const page = ref(1);

  const {data: instruments, status} = useLazyFetch('/api/instruments/published', {
    transform: (data) => {
      displayed.value = data;
      data.forEach(el => {
        topInstrumentsChecks.value.push({objectId: el.objectId, top: el.topInstrument});
        if(!types.value.includes(el.type.name)) {
          types.value.push(el.type.name)
        }
      });
      return data;
    }
  });

const headers = [
  {title: 'Top', key: 'top'},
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
]

function updateItems(n: number) {
  itemsPerPage.value = n;
}

function updatePage(n: number) {
  page.value = n;
}

function submit() {
  userStore.updateTopInstruments(topInstrumentsChecks.value);
  disabled.value = true;
}

function reset() {
  instruments.value.forEach((el, i) => {
    topInstrumentsChecks.value[i].top = el.topInstrument
  })
}

function enableButtons() {
  disabled.value = false;
}

function findType(e:any) {
  const type = e.target.value;
  displayed.value = instruments.value.filter(el => el.type.name === type)
}

function resetFilters() {
  displayed.value = instruments.value;
}
</script>

<template>
  <div class="flex flex-col gap-4 py-16">
    <h3 class="font-regular text-3xl pb-4 pl-2">TOP INSTRUMENTS</h3>
    <div v-if="status === 'pending'">Loading...</div>
    <div v-else>
      <v-card class="mb-4" title="Choose instruments">
        <v-card-item class="pt-0">
          <div class="w-full flex gap-2 flex-wrap">
            <button @click="findType($event)" :value="type" v-for="type in types" :key="type" class="pt-2 rounded px-2 py-1 bg-backoffice-admin text-white">{{type}}</button>
          </div>
          <div class="w-full text-end">
            <button @click="resetFilters" class="rounded px-2 py-1 text-backoffice-admin text-sm mt-2" style="border: #060922 solid 1px">Reset filters</button>
          </div>
        </v-card-item>
      </v-card>
      <div class="rounded-t pb-16">
          <v-data-table :items="displayed" :headers="headers" @update:itemsPerPage="(items)=>updateItems(items)" @update:page="(page)=>updatePage(page)">
            <template v-slot:item.top="{item, index}">
              <p>{{topInstrumentsChecks[index + ((page - 1) * itemsPerPage)]}}</p>
              <input @change="enableButtons" type="checkbox" :checked="item.topInstrument" :id="item.objectId" v-model="topInstrumentsChecks[index + ((page - 1) * itemsPerPage)].top"/>
            </template>
            <template v-slot:item.preview="{item}">
              <div class="w-[50px] h-[50px] my-2">
                <img class="w-[50px] h-[50px] rounded object-cover" :src="item.previewImage.url" alt="instrument-preview"/>
              </div>
            </template>
          </v-data-table>
          <div class="flex gap-2 w-full justify-end bg-white rounded-b px-4 pb-4 pt-2">
            <button :class="`${disabled ? 'bg-slate-100 text-slate-300' : 'bg-slate-300 text-slate-950'} rounded px-2 py-1 text-sm`" @click="reset" :disabled="disabled">Reset</button>
            <button :class="`${disabled ? 'bg-slate-100 text-slate-300' : 'bg-sky-600 text-white'} rounded px-2 py-1 text-sm`" @click="submit" :disabled="disabled">Save changes</button>
          </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>