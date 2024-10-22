<script setup lang="ts">
type Button = {
  content: string,
  color: string,
  click: () => void
}
  const props = defineProps<Button>()
</script>

<template>
  <button @click="click" :class="`bg-${props.color} rounded text-slate-50 px-3 py-1 mb-1 flex gap-2 align-center`">
    <slot/>
    {{content}}
  </button>
</template>

<style scoped lang="scss">

</style>