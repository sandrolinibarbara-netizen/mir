<script setup lang="ts">
  const props = defineProps({
    instrument: String,
    author: String,
    url: String,
    id: String
  })
  const instrumentCapped = computed(() => props.instrument?.toUpperCase())
</script>

<template>
  <li class="min-[800px]:w-[calc(25%-0.75rem)] w-[calc(50%-0.75rem)]">
    <NuxtLink :to="`${id}`">
      <img class="rounded w-full h-[50vh] object-cover" :src="url" alt="instrument-picture"/>
      <div class="w-full border-slate-950 text-slate-950 flex align-center justify-between px-4 py-2" style="border-bottom-width: 1px">
        <div class="font-regular h-[75px] flex align-center justify-center w-full">
          <p class="text-center">
            <span>{{instrumentCapped}} </span>
            <span class="font-italic">/ {{author}}</span>
          </p>
        </div>
      <span>&rarr;</span></div>
    </NuxtLink>
  </li>
</template>

<style scoped lang="scss">

</style>