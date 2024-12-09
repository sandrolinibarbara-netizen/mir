<script setup lang="ts">
import {useRoleListStore} from "@/stores/RoleList";

type Type = {
  role: 'constructors' | 'collectors',
  type: 'persona' | 'company'
}
const route = useRoute();
const props = defineProps<Type>();
const userStore = useUserStore();
const rolesStore = useRoleListStore();
const {currentUser} = storeToRefs(userStore);
const isLoadingUser = ref(false);

if(!currentUser.value.id) {
  console.log('quaso')
  isLoadingUser.value = true
  await userStore.getSession();
  setTimeout(runMiddleware, 400)
} else if(currentUser.value.id && currentUser.value.role) {
  rolesStore.fetch(props.role, props.type);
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

async function runMiddleware() {
  if(!currentUser.value.role && (
      route.path === '/constructors/persona'
      || route.path === '/constructors/company'
      || route.path === '/collectors/persona'
      || route.path === '/collectors/company')) {
    await navigateTo('/archive-denied');
  } else if(currentUser.value.role) {
    rolesStore.fetch(props.role, props.type);
  }
  isLoadingUser.value = false;
}

</script>

<template>
  <div v-if="isLoadingUser" class="text-9xl h-screen text-h-orange flex align-center justify-center pt-32 font-regular">Loading...</div>
  <div v-else>
    <div v-if="isLoading === true" class="text-9xl h-screen text-h-orange flex align-center justify-center pt-32 font-regular">Loading...</div>
    <ListPage v-else :title="title" :data=displayed :color="`${color}`" :type-user="`${type}`" :user="props.role">
    <div class="w-1/3 font-regular text-lg mt-8">
      <h4 class="text-slate-950 mr-20 pb-2" style="border-bottom: #0a0a0a solid 1px">Starts with</h4>
      <div class="flex flex-wrap gap-1 w-2/4 pt-2 text-slate-400">
        <button @click="rolesStore.startsWith(String.fromCharCode(64+n), type)" v-for="n in 26" :key="n" class="-pb-1">
          {{String.fromCharCode(64+n)}}
        </button>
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
      <ButtonCta content="Reset filters" color="h-orange" :border="true" :onclick="rolesStore.resetFilter" :click="true"/>
    </div>
  </ListPage>
  </div>
</template>

<style scoped lang="scss">

</style>