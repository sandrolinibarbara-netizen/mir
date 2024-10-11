<script setup lang="ts">
  import {filename} from "pathe/utils";

  const props = defineProps({
    text: {
      type: String,
      default: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse est purus, eleifend nec porttitor in, consequat ut nisl. Nullam augue dolor, efficitur vel mi in, elementum commodo nisi. In urna eros, ornare sed rutrum ut, lobortis sit amet quam. Integer a risus quis tellus pulvinar efficitur. Nam tincidunt ligula nisl, nec auctor ipsum efficitur at. Vestibulum ultricies dui vel ipsum sollicitudin, at dapibus ex porta. Vestibulum id aliquam magna, nec commodo lorem. Vestibulum vitae risus tellus. Etiam fermentum lectus ultricies lorem dictum, at rhoncus metus consequat."
    },
    image: {
      type: String,
      default: '2d5ca0c0467c033d141ad9d33b071e21.jpeg'
    }
  })

  const glob = import.meta.glob('@/assets/images/default/*.jpeg', {eager:true});
  const images = Object.fromEntries(
      Object.entries(glob).map(([key, value]) => [filename(key), value.default])
  )

  const imageName = computed(() => props.image.split('.')[0])
</script>

<template>
  <div class="flex w-full h-full align-center justify-center gap-20">
    <p class="w-2/4 font-regular text-menu text-1.5xl">{{text}}</p>
    <img class="w-2/4" :src="images[`${imageName}`]" alt="violin-lab"/>
  </div>
</template>

<style scoped lang="scss">

</style>