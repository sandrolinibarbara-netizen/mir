<script setup lang="ts">

import NumberedList from "@/components/NumberedList.vue";
</script>

<template>
  <section class="h-screen w-screen relative text-center">
    <div class="relative z-10" style="top:55%; transform:translateY(-55%);">
      <h1>
        <span class="font-italic text-braun text-9xlb font-extralight"><em>Come nasce</em></span>
        <span class="font-regular text-braun text-8xl ml-4">Mir</span>
      </h1>
      <p class="font-regular text-braun text-2.5xl font-light mt-6 w-[65%] m-auto">Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Fusce pharetra vulputate facilisis. Sed ante leo, commodo sit amet tempor nec, tincidunt sed libero.
        Morbi eu ipsum vel tortor pharetra faucibus eget in erat.</p>
    </div>
  </section>

  <section class="bg-chocolate py-16">
    <div class="w-[90vw] h-[70vh] m-auto align-center justify-center">
      <Slide image="a6d33e69da24169a3486a1b671c85171.jpeg" class="h-[85%] rounded" order="flex-row-reverse">
        <div class="w-2/4">
        <H2 title-italic="Our" title-reg="History" class="pt-8 pb-12" color-italic="menu" color-reg="menu" :thin='true'/>
          <p class="font-regular text-lg text-white">Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Fusce pharetra vulputate facilisis. Sed ante leo,
            commodo sit amet tempor nec, tincidunt sed libero. Morbi eu ipsum vel tortor pharetra faucibus eget in erat.
            Phasellus at porta nisl. Curabitur tellus nibh, aliquet a hendrerit sed, tincidunt in diam.
            Suspendisse vel odio vitae mauris vestibulum vestibulum in sit amet quam. Suspendisse pharetra enim id dolor tincidunt pretium.
            Donec dapibus pulvinar nunc tristique consectetur.</p>
          <div class="w-full text-end mt-12">
            <ButtonCta content="Subscribe now &rarr;" color="braun"/>
          </div>
        </div>
      </Slide>
    </div>
  </section>

  <section class="h-[50vh] w-screen relative text-center">
    <img class="absolute z-0 object-cover object-center h-full w-screen" src="@/assets/images/a6d33e69da24169a3486a1b671c85171.jpeg" alt="hero-violin"/>
  </section>

  <section class="bg-web-back py-16 text-center">
    <div class="w-[90vw] h-[70vh] m-auto align-center justify-center">
      <Slide image="62d7d3c08a8bbf182da700535aa19b0e.jpeg" class="h-[85%] rounded" order="flex-row-reverse">
        <div class="w-3/4">
          <NumberedList number="01" content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod sapien purus, id dignissim sapien feugiat quis."/>
          <NumberedList number="02" content="Nam condimentum neque et urna convallis pellentesque. Ut vestibulum gravida velit, vitae congue magna dapibus quis."/>
          <NumberedList number="03" content="Vestibulum nec velit neque. Morbi tincidunt elit lorem, id sollicitudin libero cursus in. Duis facilisis ligula at cursus consequat. "/>
          <NumberedList number="04" content="Etiam aliquet finibus sagittis. Morbi vulputate efficitur sem, nec volutpat sem laoreet aliquam. Curabitur ut lacus sed ipsum sodales efficitur."/>
          <NumberedList number="05" content="In facilisis erat at elit mattis, non consectetur mi semper. Vestibulum auctor nisi sed odio pellentesque consectetur. In ultrices nibh in lorem dapibus, vitae sollicitudin turpis mattis."/>
        </div>
      </Slide>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>