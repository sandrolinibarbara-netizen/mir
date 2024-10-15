<script setup lang="ts">
const {data} = useFetch('/api/collectors/persona');
</script>

<template>
  <ListPage title="Collectors" :data="data" color="braun" type-user="persona"/>
</template>

<style scoped lang="scss">

</style>