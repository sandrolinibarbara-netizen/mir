<script setup lang="ts">
  const props = defineProps({
    content: String,
    color: String
  })
</script>

<template>
  <button :class="`bg-${props.color} rounded text-lg text-slate-50 px-6 py-2 font-regular w-fit`">{{content}}</button>
</template>

<style scoped lang="scss">

</style>