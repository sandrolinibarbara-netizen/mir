<script setup lang="ts">
import NumberedList from "@/components/NumberedList.vue";

const sectionTwo = ref(null);
const sectionTwoSlide = ref(false);

const sectionThree = ref(null);
const sectionThreeSlide = ref(false);

useIntersectionObserver(
    sectionTwo,
    ([entry], observerElement) => {
      if(sectionTwoSlide.value) {
        return;
      } else {
        sectionTwoSlide.value = entry?.isIntersecting || false;
      }
    },
)

useIntersectionObserver(
    sectionThree,
    ([entry], observerElement) => {
      if(sectionThreeSlide.value) {
        return;
      } else {
        sectionThreeSlide.value = entry?.isIntersecting || false;
      }
    },
)
</script>

<template>
  <section class="min-h-screen w-screen flex flex-col align-center justify-center text-center py-32">
      <h1 class="w-[90%]">
        <span class="font-italic text-braun text-9xlb font-extralight inline-block"><em>What is</em></span>
        <span class="font-regular text-braun text-8xl ml-4 inline-block">Mir</span>
      </h1>
      <p class="font-regular text-braun text-2.5xl font-light mt-6 w-[80%] min-[500px]:w-[65%] min-[1540px]:w-[50%] min-[1920px]:w-[40%]">Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Fusce pharetra vulputate facilisis. Sed ante leo, commodo sit amet tempor nec, tincidunt sed libero.
        Morbi eu ipsum vel tortor pharetra faucibus eget in erat.</p>
  </section>

  <section class="bg-chocolate py-16">
    <div ref="sectionTwo" class="w-[90vw] min-h-[70vh] m-auto align-center justify-center">
      <Slide :section="sectionTwoSlide" image="a6d33e69da24169a3486a1b671c85171.jpeg" class="h-[85%] rounded" order="min-[1200px]:flex-row-reverse" animation="animate-slideIn">
        <div v-on:animationend="removeClass($event)" :class="`${sectionTwoSlide ? 'animate-slideInTop' : ''} opacity-nope min-[1200px]:w-2/4 w-full`">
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
    <div class="w-[90vw] min-h-[70vh] m-auto align-center justify-center">
      <Slide ref="sectionThree" :section="sectionThreeSlide" image="62d7d3c08a8bbf182da700535aa19b0e.jpeg" class="h-[85%] rounded" order="min-[1200px]:flex-row-reverse" animation="animate-slideIn">
        <div class="min-[1200px]:w-3/4 w-full">
          <NumberedList :section="sectionThreeSlide" animation="animate-slideInRev" number="01" content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod sapien purus, id dignissim sapien feugiat quis."/>
          <NumberedList :section="sectionThreeSlide" animation="animate-slideInRevMoreDelay" number="02" content="Nam condimentum neque et urna convallis pellentesque. Ut vestibulum gravida velit, vitae congue magna dapibus quis."/>
          <NumberedList :section="sectionThreeSlide" animation="animate-slideInRevMoreMoreDelay" number="03" content="Vestibulum nec velit neque. Morbi tincidunt elit lorem, id sollicitudin libero cursus in. Duis facilisis ligula at cursus consequat. "/>
          <NumberedList :section="sectionThreeSlide" animation="animate-slideInRevMorePlusDelay" number="04" content="Etiam aliquet finibus sagittis. Morbi vulputate efficitur sem, nec volutpat sem laoreet aliquam. Curabitur ut lacus sed ipsum sodales efficitur."/>
          <NumberedList :section="sectionThreeSlide" animation="animate-slideInRevMoreMorePlusDelay" number="05" content="In facilisis erat at elit mattis, non consectetur mi semper. Vestibulum auctor nisi sed odio pellentesque consectetur. In ultrices nibh in lorem dapibus, vitae sollicitudin turpis mattis."/>
        </div>
      </Slide>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>