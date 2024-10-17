<script setup lang="ts">
const {data, status} = useFetch('/api/constructors/persona');
console.log(data)
</script>

<template>
  <div v-if="status === 'pending'">Loading...</div>
  <ListPage v-else title="Constructors" :data="data" color="h-orange" type-user="persona"/>
</template>

<style scoped lang="scss">

</style>