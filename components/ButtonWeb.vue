<script setup lang="ts">
  const props = defineProps({
    content: String,
    color: String
  })
</script>

<template>
  <button :class="`bg-${props.color} rounded text-slate-50 px-3 py-1 mb-1`">{{content}}</button>
</template>

<style scoped lang="scss">

</style>