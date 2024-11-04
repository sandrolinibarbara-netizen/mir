<script setup lang="ts">
  const search = ref('')
  type SearchBar = {
    type : 'persona' | 'company',
  }
  const props = defineProps<SearchBar>();
  const rolesStore = useRoleListStore();

</script>

<template>
  <form @submit.prevent="rolesStore.contains(search, props.type)" class="flex gap-2 align-center bg-white rounded p-2 mb-1">
    <Magnifier class="text-slate-400"/>
    <input class="w-full" type="text" placeholder="Search..." v-model="search"/>
  </form>
</template>

<style scoped lang="scss">

</style>