<script setup lang="ts">
import H2 from "@/components/H2.vue";
import ListPage from "@/components/ListPage.vue";

const {data} = useFetch('/api/constructors/company');
</script>

<template>
  <ListPage title="Constructors" :data="data" color="h-orange" type-user="company"/>
</template>

<style scoped lang="scss">

</style>