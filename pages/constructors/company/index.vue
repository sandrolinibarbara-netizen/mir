<script setup lang="ts">
const {data, status} = useFetch('/api/constructors/company');
</script>

<template>
  <div v-if="status === 'pending'">Loading...</div>
  <ListPage v-else title="Constructors" :data="data" color="h-orange" type-user="company"/>
</template>

<style scoped lang="scss">

</style>