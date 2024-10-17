<script setup lang="ts">
  import {filename} from "pathe/utils";

  const props = defineProps({
    image: {
      type: String,
      default: '2d5ca0c0467c033d141ad9d33b071e21.jpeg'
    },
    class: {
      type: String,
      default: 'w-2/4 rounded'
    },
    order: {
      type: String,
      default: ''
    }
  })

  const glob = import.meta.glob('@/assets/images/*.jpeg', {eager:true});
  const images = Object.fromEntries(
      Object.entries(glob).map(([key, value]) => [filename(key), value.default])
  )

  const imageName = computed(() => props.image.split('.')[0])
</script>

<template>
  <div :class="`flex w-full h-full align-center justify-center gap-20 ${props.order}`">
   <slot/>
    <img :class="`${props.class}`" :src="images[`${imageName}`]" alt="violin-lab"/>
  </div>
</template>

<style scoped lang="scss">

</style>