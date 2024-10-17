<script setup lang="ts">
  const props = defineProps({
    number: String,
    content: {
      type: String,
      default: ""
    }
  })
</script>

<template>
  <div class="flex align-center justify-center gap-8 p-4 font-regular" style="border-bottom: #61524C solid 1px">
    <p class="font-italic text-5xl pt-2 text-braun">
      {{props.number}}.
    </p>
    <p class="text-start">
      {{props.content.toUpperCase()}}
    </p>
  </div>
</template>

<style scoped lang="scss">

</style>