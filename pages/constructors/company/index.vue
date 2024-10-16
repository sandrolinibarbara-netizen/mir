<script setup lang="ts">
const {data} = useFetch('/api/constructors/company');
</script>

<template>
  <ListPage title="Constructors" :data="data" color="h-orange" type-user="company"/>
</template>

<style scoped lang="scss">

</style>