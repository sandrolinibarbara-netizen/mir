<script setup lang="ts">
  const props = defineProps({
    title: String,
    description: String
  })
</script>

<template>
  <div class="flex w-full gap-8 py-8" style="border-bottom: #61524C solid 1px;">
    <h3 class="font-regular text-8xl w-1/3 text-braun font-light">{{title}}</h3>
    <div class="w-2/3 pt-4">{{ description }}</div>
  </div>
</template>

<style scoped lang="scss">

</style>