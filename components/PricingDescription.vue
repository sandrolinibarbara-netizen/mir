<script setup lang="ts">
  const props = defineProps({
    title: String,
    description: String
  })
</script>

<template>
  <div class="flex min-[1084px]:flex-row flex-col w-full gap-8 py-8" style="border-bottom: #61524C solid 1px;">
    <h3 class="title font-regular text-6xl min-[1084px]:w-1/3 w-full text-braun font-light">{{title}}</h3>
    <div class="min-[1084px]:w-2/3 w-full pt-4">{{ description }}</div>
  </div>
</template>

<style scoped lang="scss">
 @media all and (min-width:400px) {
   .title {
     font-size: 72px;
     line-height: 1;
   }
 }
</style>