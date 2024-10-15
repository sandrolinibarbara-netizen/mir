<script setup lang="ts">
import H2 from "@/components/H2.vue";
import ListPage from "@/components/ListPage.vue";

const {data} = useFetch('/api/collectors/company');
</script>

<template>
  <ListPage title="Collectors" :data="data" color="h-orange" type-user="company"/>
</template>

<style scoped lang="scss">

</style>