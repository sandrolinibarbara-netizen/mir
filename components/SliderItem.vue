<script setup lang="ts">
  const props = defineProps({
    instrument: String,
    author: String,
    url: String
  })
  const instrumentCapped = computed(() => props.instrument?.toUpperCase())
</script>

<template>
  <li class="w-1/4">
    <img class="rounded w-[25vw] h-[50vh] object-cover" :src="url" alt="instrument-picture"/>
    <p class="w-full border-slate-950 text-slate-950 flex align-center justify-between px-4 py-2" style="border-bottom-width: 1px"><span class="font-regular">{{instrumentCapped}} <em class="font-italic">/ {{author}}</em></span>
    <span>&rarr;</span></p>
  </li>
</template>

<style scoped lang="scss">

</style>