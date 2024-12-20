<script setup lang="ts">
  import {filename} from "pathe/utils";

  const props = defineProps({
    image: {
      type: String,
      default: '2d5ca0c0467c033d141ad9d33b071e21.jpeg'
    },
    class: {
      type: String,
      default: 'rounded'
    },
    order: {
      type: String,
      default: ''
    },
    section: {
      type: Boolean,
      default: false
    }

  })

  const glob = import.meta.glob('@/assets/images/*.jpeg', {eager:true});
  const images = Object.fromEntries(
      Object.entries(glob).map(([key, value]) => [filename(key), value.default])
  )

  const imageName = computed(() => props.image.split('.')[0]);

  function removeClass(event) {
    const element = event.target;
    element.classList.remove('opacity-nope')
  }
</script>

<template>
  <div :class="`flex flex-col w-full h-full align-center justify-center gap-20 ${props.order}`">
   <slot/>
    <img v-on:animationend="removeClass($event)" :class="`${section ? 'animate-slideInRev' : ''} opacity-nope pic ${props.class}`" :src="images[`${imageName}`]" alt="violin-lab"/>
  </div>
</template>

<style scoped lang="scss">
.pic {
  width: 100%;
  height: 40vh;
  object-fit: cover;
  object-position: center;
}
@media all and (min-width:1200px) {
  .pic {
    width: 50%;
    height: auto;
  }
}
</style>