<script setup lang="ts">
const {data} = useFetch('/api/collectors/company');
</script>

<template>
  <ListPage title="Collectors" :data="data" color="braun" type-user="company"/>
</template>

<style scoped lang="scss">

</style>