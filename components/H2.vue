<script setup lang="ts">
type H2 = {
  titleItalic: string,
  titleReg?: string,
  colorItalic: string,
  colorReg: string,
  class: string,
  thin?: boolean,
  smaller?: boolean
}
const props = defineProps<H2>();
</script>

<template>
  <h2 :class="`${props.class}`">
    <em :class="`font-italic ${thin? 'font-extralight' : 'font-light'} ${smaller? 'text-7xl' : 'text-9xlb'} text-${colorItalic}`">
      {{titleItalic}}
    </em>
    <span v-if="titleReg" :class="`inline-block font-regular font-light ${smaller? 'text-7xl ml-2' : 'text-9xlb ml-4'} text-${colorReg}`">
      {{titleReg}}
    </span>
  </h2>
</template>

<style scoped lang="scss">

</style>