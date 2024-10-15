<script setup lang="ts">
const {data} = useFetch('/api/constructors/persona');
</script>

<template>
  <ListPage title="Constructors" :data="data" color="h-orange" type-user="persona"/>
</template>

<style scoped lang="scss">

</style>