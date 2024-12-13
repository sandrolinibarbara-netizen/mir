<script setup lang="ts">
import {useRoleListStore} from "@/stores/RoleList";

type Type = {
  role: 'constructors' | 'collectors',
}

const props = defineProps<Type>();
const userStore = useUserStore();
const rolesStore = useRoleListStore();
const {currentUser} = storeToRefs(userStore);

if(!currentUser.value.role) {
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
    const arr = role.value.split('');
    const capital = arr[0].toUpperCase();
    arr.shift();
    return capital + arr.join('');
  }
})
const range = ref();
const collectionType = ref("2");

function reset() {
  collectionType.value = '2';
  rolesStore.resetFilter();
}

</script>

<template>
    <div v-if="isLoading === true" class="text-9xl h-screen text-h-orange flex align-center justify-center pt-32 font-regular">Loading...</div>
    <ListPage v-else :title="title" :data=displayed :color="`${color}`" :user="props.role">
    <div class="w-1/3 font-regular text-lg mt-8">
      <h4 class="text-slate-950 mr-20 pb-2" style="border-bottom: #0a0a0a solid 1px">Starts with</h4>
      <div class="flex flex-wrap gap-1 w-2/4 pt-2 text-slate-400">
        <button @click="rolesStore.startsWith(String.fromCharCode(64+n))" v-for="n in 26" :key="n" class="-pb-1">
          {{String.fromCharCode(64+n)}}
        </button>
      </div>

      <div v-if="props.role === 'collectors'">
        <h4 class="text-slate-950 mr-20 pb-2 mt-8" style="border-bottom: #0a0a0a solid 1px">Collection type</h4>
        <div class="flex flex-wrap gap-4 w-2/4 pt-4 text-slate-400">
          <label class="flex align-center gap-2">Public
            <input @input="rolesStore.chooseCollectionType($event)" name="collectionType" v-model="collectionType" type="radio" class="pt-2 rounded px-2 py-1 bg-white" value="1" />
          </label>
          <label class="flex align-center gap-2">Private
            <input @input="rolesStore.chooseCollectionType($event)" name="collectionType" v-model="collectionType" type="radio" class="pt-2 rounded px-2 py-1 bg-white" value="0" />
          </label>
        </div>
      </div>

      <div v-if="types.length > 0">
        <h4 class="text-slate-950 mr-20 pb-2 mt-8" style="border-bottom: #0a0a0a solid 1px">Instrument type</h4>
        <div class="flex flex-wrap gap-1 w-2/4 pt-4 text-slate-400">
          <button @click="rolesStore.findType($event)" v-for="(instrument, index) in types" :key="index" class="pt-2 rounded px-2 py-1 bg-white" :value="`${instrument}`">
            {{instrument}}
          </button>
        </div>
      </div>

      <div v-if="min !== 0">
        <h4 class="text-slate-950 mr-20 pb-2 mt-8" style="border-bottom: #0a0a0a solid 1px">Instrument date</h4>
        <div class="flex flex-wrap gap-1 w-2/4 pt-4 text-slate-400">
          <input @mouseup="rolesStore.maxRange(range)" class="w-[200px]" type="range" id="years" name="years" :min="`${min}`" :max="`${max}`" v-model="range"/>

          <div class="flex justify-between align-center w-[200px] text-slate-400">
            <p>{{min}}</p>
            <p class="text-sm">{{range}}</p>
            <p>{{max}}</p>
          </div>
        </div>
      </div>
      <ButtonCta content="Reset filters" color="h-orange" :border="true" :onclick="reset" :click="true"/>
    </div>
  </ListPage>
</template>

<style scoped lang="scss">

</style>