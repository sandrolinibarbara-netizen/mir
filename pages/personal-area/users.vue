<script setup lang="ts">
definePageMeta({
    layout: 'backoffice'
})
  const {data, status} = await useFetch('/api/users/all')
  console.log(data)
</script>

<template>
  <div v-if="status === 'pending'">Loading...</div>
  <v-data-table v-else :items="data"></v-data-table>
</template>

<style scoped lang="scss">

</style>