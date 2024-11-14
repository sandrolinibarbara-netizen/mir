<script setup lang="ts">
type Button = {
  content: string,
  color: string,
  click: () => void
}
  const props = defineProps<Button>();
  const bgColor = computed(() => {
    return 'bg-' + props.color
  })
</script>

<template>
  <button @click="click" :class="`bg-grei rounded text-slate-50 px-3 py-1 mb-1 flex gap-2 align-center`">
    <slot/>
    {{content}}
  </button>
</template>

<style scoped lang="scss">

</style>