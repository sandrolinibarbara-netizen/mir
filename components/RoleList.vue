<script setup lang="ts">
import {useRoleListStore} from "@/stores/RoleList";
import checkTemp from "@/composables/checkDate";

type Type = {
  role: 'constructors' | 'collectors',
}

const props = defineProps<Type>();
const userStore = useUserStore();
const rolesStore = useRoleListStore();
const {currentUser} = storeToRefs(userStore);

console.log(currentUser.value.role);
console.log(checkTemp(currentUser.value.createdAt))
console.log(currentUser.value.createdAt)

if(!currentUser.value.role && (!checkTemp(currentUser.value.createdAt) || !currentUser.value.createdAt)) {
  await navigateTo('/archive-denied');
} else {
  rolesStore.fetch(props.role);
}

const {role, displayed, isLoading, min, max, types} = storeToRefs(rolesStore);
const color = computed(() => {
  return role.value === 'constructors'
      ? 'h-orange'
      : role.value === 'collectors'
          ? 'braun'
          : 'slate-950'
});
const title = computed(() => {
  if(role.value) {
    if(role.value === 'constructors') {
      return 'Makers';
    }
    const arr = role.value.split('');
    const capital = arr[0].toUpperCase();
    arr.shift();
    return capital + arr.join('');
  }
})
const range = ref();
const collectionType = ref("2");
const search = ref('');

const windowWidth = ref(window?.innerWidth);
onMounted(() => {
  window.addEventListener('resize', () => {
    windowWidth.value = window.innerWidth;
  });
});

function startsWith(n:number) {
  search.value = '';
  rolesStore.startsWith(String.fromCharCode(64+n));
}

function findType(event) {
  search.value = '';
  rolesStore.findType(event)
}

function chooseCollectionType(event) {
  search.value = '';
  rolesStore.chooseCollectionType(event);
}

function maxRange(range) {
  search.value = '';
  rolesStore.maxRange(range);
}

function reset() {
  collectionType.value = '2';
  search.value = '';
  rolesStore.resetFilter();
}

</script>

<template>
    <div v-if="isLoading === true" class="text-9xl h-screen text-h-orange flex align-center justify-center pt-32 font-regular">Loading...</div>
    <ListPage v-else :title="title" :data=displayed :color="`${color}`" :user="props.role" v-model="search">
      <template v-slot:searchBar>
        <form @submit.prevent="rolesStore.contains(search)" class="min-[1000px]:w-full w-[98%] flex gap-2 align-center bg-white rounded p-2 mb-1">
          <Magnifier class="text-slate-400"/>
          <input class="w-full" type="text" placeholder="Search..." v-model="search"/>
        </form>
      </template>
      <div v-if="!windowWidth">Loading...</div>
      <div v-else class="w-[98%] min-[1000px]:w-1/3">
        <Accordion v-if="windowWidth < 1000" question="Filters" icon="filter" item-classes="bg-white min-[1000px]:bg-transparent text-md mb-12 rounded bg-white text-gray-400">
          <div class="filters-box w-full rounded p-4">
            <div class="filters font-regular text-lg flex flex-col gap-4">
              <div class="filter w-full">
                <h4 class="filter-first-title text-slate-950 pb-2" style="border-bottom: #0a0a0a solid 1px">Starts with</h4>
                <div class="flex flex-wrap gap-1 w-4/5 pt-2 text-slate-400">
                  <button @click="rolesStore.startsWith(String.fromCharCode(64+n))" v-for="n in 26" :key="n" class="-pb-1">
                    {{String.fromCharCode(64+n)}}
                  </button>
                </div>
              </div>

              <div v-if="props.role === 'collectors'" class="filter w-full">
                <h4 class="filter-title text-slate-950 pb-2" style="border-bottom: #0a0a0a solid 1px">Collection type</h4>
                <div class="flex flex-wrap gap-4 w-4/5 pt-4 text-slate-400">
                  <label class="flex align-center gap-2">Public
                    <input @input="rolesStore.chooseCollectionType($event)" name="collectionType" v-model="collectionType" type="radio" class="pt-2 rounded px-2 py-1 bg-white" value="1" />
                  </label>
                  <label class="flex align-center gap-2">Private
                    <input @input="rolesStore.chooseCollectionType($event)" name="collectionType" v-model="collectionType" type="radio" class="pt-2 rounded px-2 py-1 bg-white" value="0" />
                  </label>
                </div>
              </div>

              <div v-if="types.length > 0" class="filter w-full">
                <h4 class="filter-title text-slate-950 pb-2" style="border-bottom: #0a0a0a solid 1px">Instrument type</h4>
                <div class="flex flex-wrap gap-1 w-4/5 pt-4 text-slate-400">
                  <button @click="rolesStore.findType($event)" v-for="(instrument, index) in types" :key="index" class="pt-2 rounded px-2 py-1 bg-white" :value="`${instrument}`">
                    {{instrument}}
                  </button>
                </div>
              </div>

              <div v-if="min !== 0" class="filter w-full">
                <h4 class="filter-title text-slate-950 pb-2" style="border-bottom: #0a0a0a solid 1px">Instrument date</h4>
                <div class="flex flex-wrap gap-1 w-4/5 pt-4 text-slate-400">
                  <input @mouseup="rolesStore.maxRange(range)" class="w-full" type="range" id="years" name="years" :min="`${min}`" :max="`${max}`" v-model="range"/>

                  <div class="flex justify-between align-center w-full text-slate-400">
                    <p>{{min}}</p>
                    <p class="text-sm">{{range}}</p>
                    <p>{{max}}</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="filters-reset w-full mt-4 text-end">
              <ButtonCta content="Reset filters" color="h-orange" :border="true" :onclick="reset" :click="true"/>
            </div>
          </div>
        </Accordion>
        <div v-else>
          <div class="filters-box w-full rounded p-4">
            <div class="filters font-regular text-lg flex flex-col gap-4">
              <div class="filter w-full">
                <h4 class="filter-first-title text-slate-950 pb-2" style="border-bottom: #0a0a0a solid 1px">Starts with</h4>
                <div class="flex flex-wrap gap-1 w-4/5 pt-2 text-slate-400">
                  <button @click="startsWith(n)" v-for="n in 26" :key="n" class="-pb-1">
                    {{String.fromCharCode(64+n)}}
                  </button>
                </div>
              </div>

              <div v-if="props.role === 'collectors'" class="filter w-full">
                <h4 class="filter-title text-slate-950 pb-2" style="border-bottom: #0a0a0a solid 1px">Collection type</h4>
                <div class="flex flex-wrap gap-4 w-4/5 pt-4 text-slate-400">
                  <label class="flex align-center gap-2">Public
                    <input @input="chooseCollectionType($event)" name="collectionType" v-model="collectionType" type="radio" class="pt-2 rounded px-2 py-1 bg-white" value="1" />
                  </label>
                  <label class="flex align-center gap-2">Private
                    <input @input="chooseCollectionType($event)" name="collectionType" v-model="collectionType" type="radio" class="pt-2 rounded px-2 py-1 bg-white" value="0" />
                  </label>
                </div>
              </div>

              <div v-if="types.length > 0" class="filter w-full">
                <h4 class="filter-title text-slate-950 pb-2" style="border-bottom: #0a0a0a solid 1px">Instrument type</h4>
                <div class="flex flex-wrap gap-1 w-4/5 pt-4 text-slate-400">
                  <button @click="findType($event)" v-for="(instrument, index) in types" :key="index" class="pt-2 rounded px-2 py-1 bg-white" :value="`${instrument}`">
                    {{instrument}}
                  </button>
                </div>
              </div>

              <div v-if="min !== 0" class="filter w-full">
                <h4 class="filter-title text-slate-950 pb-2" style="border-bottom: #0a0a0a solid 1px">Instrument date</h4>
                <div class="flex flex-wrap gap-1 w-4/5 pt-4 text-slate-400">
                  <input @mouseup="maxRange(range)" class="w-full" type="range" id="years" name="years" :min="`${min}`" :max="`${max}`" v-model="range"/>

                  <div class="flex justify-between align-center w-full text-slate-400">
                    <p>{{min}}</p>
                    <p class="text-sm">{{range}}</p>
                    <p>{{max}}</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="filters-reset w-full mt-4 text-end">
              <ButtonCta content="Reset filters" color="h-orange" :border="true" :onclick="reset" :click="true"/>
            </div>
          </div>
        </div>
      </div>
    </ListPage>
</template>

<style scoped lang="scss">

@media all and (min-width: 1000px){
  .filter-title {
    margin-right: 5rem;
    margin-top: 2rem;
  }
}

@media all and (min-width: 1000px){
  .filter-first-title {
    margin-right: 5rem;
  }
}

@media all and (min-width: 1000px){
  .filter {
    width: auto;
  }

  .filter > div {
    width: 70%;
  }
}

@media all and (min-width: 1000px){
  .filters-box {
    padding: 0;
  }
}

@media all and (min-width: 1000px){
  .filters-reset {
    text-align: start !important;
  }
}

</style>