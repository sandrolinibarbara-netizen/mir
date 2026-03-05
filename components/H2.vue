<script setup lang="ts">
type H2 = {
  titleItalic: string,
  titleReg?: string,
  colorItalic: string,
  colorReg: string,
  class: string,
  thin?: boolean,
  smaller?: boolean,
  centered?: boolean
}
const props = defineProps<H2>();
</script>

<template>
  <h2 :class="`${props.class}`">
    <em :class="`font-italic ${thin? 'font-extralight' : 'font-light'} ${smaller? 'text-7xl' : 'text-6xl title-italic'} text-${colorItalic}`">
      {{titleItalic}}
    </em>
    <span v-if="titleReg" :class="`${centered ? 'text-center' : ''} inline-block font-regular font-light ${smaller? 'text-7xl ml-2' : 'text-6xl ml-1 title-regular'} text-${colorReg}`">
      {{titleReg}}
    </span>
  </h2>
</template>
<!--min-[350px]:text-7xl min-[500px]:text-9xlb -->
<style scoped lang="scss">
  @media all and (min-width:400px) {
    .title-italic, .title-regular {
      font-size: 4.5rem;
      line-height: 1;
    }
    .title-regular {
      margin-left: 0.5rem
    }
  }

  @media all and (min-width:500px) {
    .title-italic, .title-regular {
      font-size: 5.25rem;
      line-height: 3rem;
    }
    .title-regular {
      margin-left: 1rem
    }
  }

  @media all and (min-width:800px) {
    .less-padding {
      padding-bottom: 3rem
    }
  }
</style>