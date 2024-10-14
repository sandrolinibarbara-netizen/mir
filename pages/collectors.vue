<script setup lang="ts">
import H2 from "@/components/H2.vue";
import ListPage from "@/components/ListPage.vue";

const {data} = useFetch('/api/collectors');
</script>

<template>
  <ListPage title="Collectors" :data="data" color="braun"/>
</template>

<style scoped lang="scss">

</style>