<script setup lang="ts">
  const props = defineProps({
    content: String,
    color: String,
    path: String
  })

  const color = computed(() => `bg-${props.color}`)
</script>

<template>
  <NuxtLink :to="`${props.path}`" :class="`${color} rounded text-slate-50 px-3 py-1 mb-1 flex gap-2 align-center whitespace-nowrap`">
    <slot/>
    {{content}}
  </NuxtLink>
</template>

<style scoped lang="scss">

</style>