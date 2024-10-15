<script setup lang="ts">
import H2 from "@/components/H2.vue";
import ListPage from "@/components/ListPage.vue";

const {data} = useFetch('/api/constructors/persona');
</script>

<template>
  <ListPage title="Constructors" :data="data" color="braun" type-user="persona"/>
</template>

<style scoped lang="scss">

</style>