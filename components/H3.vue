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
  <h3 :class="`${props.class}`" :id="`${titleItalic}`"><em :class="`font-italic ${thin? 'font-extralight' : 'font-light'} text-5xl text-${colorItalic}`">{{titleItalic}},</em><span v-if="titleReg" :class="`ml-4 font-regular font-light text-5xl text-${colorReg}`">{{titleReg}}</span></h3>
</template>

<style scoped lang="scss">

</style>