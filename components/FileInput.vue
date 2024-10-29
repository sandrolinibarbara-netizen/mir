<script setup lang="ts">
  const props = defineProps({
    id: String,
    label: String
  })
</script>

<template>
  <label :for="`${id}`" class="flex flex-col gap-2 max-w-[250px]">{{label}}
    <input :id="`${id}`" type="file"/>
  </label>
</template>

<style scoped lang="scss">

</style>