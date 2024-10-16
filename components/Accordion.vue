<script setup lang="ts">
  const props = defineProps({
    question: String,
    width: String
  })

  const toggled = ref(false)
  const classes = computed(() => toggled.value ? "max-h-[500px]" : "max-h-0")

  function toggle() {
    toggled.value = !toggled.value
  }
</script>

<template>
  <div :class="`${width} font-regular pt-4`">
    <div class="flex p-4 py-2 align-center justify-between font-medium" style="border-bottom: #61524C solid 1px">
      {{question}}
      <button @click="toggle" class="text-lg">+</button>
    </div>
    <div :class="`overflow-hidden transition-all duration-1000 pt-6 px-4 ${classes}`">
      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>