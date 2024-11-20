<script setup lang="ts">
  const props = defineProps({
    question: String,
    itemClasses: String,
    bodyClasses: String,
    borderBottom: Boolean
  })

  const toggled = ref(false)
  const classes = computed(() => toggled.value ? "max-h-[500px] py-6 overflow-y-auto" : "max-h-0 overflow-hidden")

  function toggle() {
    toggled.value = !toggled.value
  }
</script>

<template>
  <div :class="`${itemClasses} font-regular`">
    <div class="flex p-4 py-2 align-center justify-between font-medium" :style="`${borderBottom ? 'border-bottom: #61524C solid 1px' : ''}`">
      {{question}}
      <button @click="toggle" class="text-lg">+</button>
    </div>
    <div :class="`transition-all duration-1000 px-4 ${bodyClasses} ${classes}`">
      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>