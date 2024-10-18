<script setup lang="ts">
  const search = ref('')
  type SearchBar = {
    type : 'persona' | 'company',
    user: 'collectors' | 'constructors'
  }
  const props = defineProps<SearchBar>();
  let userStore;

  if(props.user === 'constructors') {
    userStore = useConstructorsStore();
  } else {
    userStore = useCollectorsStore();
  }
</script>

<template>
  <form @submit.prevent="userStore.contains(search, props.type)" class="flex gap-2 align-center bg-white rounded p-2 mb-1">
    <Magnifier class="text-slate-400"/>
    <input class="w-full" type="text" placeholder="Search..." v-model="search"/>
  </form>
</template>

<style scoped lang="scss">

</style>