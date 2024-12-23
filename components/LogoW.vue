<script setup lang="ts">
  const props = defineProps({
    class: String
  })
</script>

<template>
  <div><img :class="`${props.class}`" src="@/assets/images/logo_mir_negativo.png" alt="mir-logo"/></div>
</template>

<style scoped lang="scss">

</style>