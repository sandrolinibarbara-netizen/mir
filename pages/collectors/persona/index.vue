<script setup lang="ts">
const {data, status} = useFetch('/api/collectors/persona');
</script>

<template>
  <div v-if="status === 'pending'">Loading...</div>
  <ListPage v-else title="Collectors" :data="data" color="braun" type-user="persona"/>
</template>

<style scoped lang="scss">

</style>