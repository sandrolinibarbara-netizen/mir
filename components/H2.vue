<script setup lang="ts">
type H2 = {
  titleItalic: string,
  titleReg?: string,
  colorItalic: string,
  colorReg: string,
  class: string,
  thin?: boolean
}
const props = defineProps<H2>();
</script>

<template>
  <h2 :class="`${props.class}`"><em :class="`font-italic ${thin? 'font-extralight' : 'font-light'} text-9xlb text-${colorItalic}`">{{titleItalic}}</em><span v-if="titleReg" :class="`ml-4 font-regular font-light text-9xlb text-${colorReg}`">{{titleReg}}</span></h2>
</template>

<style scoped lang="scss">

</style>