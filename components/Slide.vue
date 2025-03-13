<script setup lang="ts">
  import {filename} from "pathe/utils";

  const props = defineProps({
    image: {
      type: String,
      default: '2d5ca0c0467c033d141ad9d33b071e21.jpg'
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
    },
    animation: {
      type: String,
      default: undefined
    },
    slideshow: {
      type: Boolean,
      default: false
    },
    bigImage: {
      type: Boolean,
      default: false
    }
  })

  const glob = import.meta.glob('@/assets/images/*', {eager:true});
  const images = Object.fromEntries(
      Object.entries(glob).map(([key, value]) => [filename(key), value.default])
  )

  const imageName = computed(() => props.image.split('.')[0]);

</script>

<template>
  <div :class="`flex flex-col w-full h-full align-center justify-center gap-20 ${props.order}`">
   <slot/>
    <v-carousel v-if="slideshow" v-on:animationend="removeClass($event)" :class="`${section ? animation : ''} opacity-nope pic text-center ${props.class}`"
    :hide-delimiters="true">
      <v-carousel-item
          src="/_nuxt/assets/images/00.webp"
          cover
      ></v-carousel-item>

      <v-carousel-item
          src="/_nuxt/assets/images/01.webp"
          cover
      ></v-carousel-item>

      <v-carousel-item
          src="/_nuxt/assets/images/02.webp"
          cover
      ></v-carousel-item>

      <v-carousel-item
          src="/_nuxt/assets/images/03.webp"
          cover
      ></v-carousel-item>
    </v-carousel>
    <img v-else v-on:animationend="removeClass($event)" :class="`${section ? animation : ''} opacity-nope ${bigImage ? 'bigPic' : 'pic'} ${props.class}`" :src="images[`${imageName}`]" alt="violin-lab"/>
  </div>
</template>

<style scoped lang="scss">
.pic {
  width: 100%;
  height: 40vh;
  object-fit: cover;
  object-position: center;
}
.bigPic {
  width: 100%;
}
@media all and (min-width:1200px) {
  .pic, .bigPic {
    width: 50%;
    height: auto;
  }
}
</style>