<script setup lang="ts">
  const props = defineProps({
    id: String,
    label: String
  })
</script>

<template>
  <label :for="`${id}`" class="label inline-block bg-sky-200 rounded px-8 py-2 cursor-pointer flex flex-col align-center" style="border:#0ea5e9 dashed 2px">
    <Upload width="48px" height="48px"/>
    {{label}}
    <input :id="`${id}`" type="file"/>
  </label>
</template>

<style scoped lang="scss">

</style>