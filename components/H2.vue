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
    <em :class="`font-italic ${thin? 'font-extralight' : 'font-light'} ${smaller? 'text-7xl' : 'text-6xl min-[350px]:text-7xl min-[500px]:text-9xlb'} text-${colorItalic}`">
      {{titleItalic}}
    </em>
    <span v-if="titleReg" :class="`text-center inline-block font-regular font-light ${smaller? 'text-7xl ml-2' : 'text-6xl min-[350px]:text-7xl min-[500px]:text-9xlb ml-1 min-[500px]:ml-4 min-[350px]:ml-2'} text-${colorReg}`">
      {{titleReg}}
    </span>
  </h2>
</template>

<style scoped lang="scss">

</style>