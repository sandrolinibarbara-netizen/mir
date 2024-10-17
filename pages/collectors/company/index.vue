<script setup lang="ts">
const {data, status} = useFetch('/api/collectors/company');
</script>

<template>
  <div v-if="status === 'pending'">Loading...</div>
  <ListPage v-else title="Collectors" :data="data" color="braun" type-user="company"/>
</template>

<style scoped lang="scss">

</style>