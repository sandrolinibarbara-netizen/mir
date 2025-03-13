<script setup lang="ts">
import NumberedList from "@/components/NumberedList.vue";
import {useRoleListStore} from "@/stores/RoleList";

const userStore = useUserStore();
const {currentUser} = storeToRefs(userStore);
console.log(currentUser.value)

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
      <p class="font-regular text-braun text-0.5xlg font-light mt-6 w-[80%] min-[500px]:w-[65%] min-[1540px]:w-[50%] min-[1920px]:w-[40%]">
        <strong>Musical Instrument Register</strong> aims at creating a protection service for the present and the future, providing necessary information to identify clearly and unambiguously a handcrafted contemporary musical instrument through information provided by the makers themselves.
        The musical instruments will be verified through certificates produced by the authors and/or a unique code provided by MIR.</p>
  </section>

  <section class="bg-chocolate py-16">
    <div ref="sectionTwo" class="w-[90vw] min-h-[70vh] m-auto flex align-center justify-center">
      <Slide :slideshow=true :section="sectionTwoSlide" image="62d7d3c08a8bbf182da700535aa19b0e.jpg" class="h-[85%] rounded" order="min-[1200px]:flex-row-reverse" animation="animate-slideIn">
        <div v-on:animationend="removeClass($event)" :class="`${sectionTwoSlide ? 'animate-slideInTop' : ''} opacity-nope min-[1200px]:w-2/4 w-full`">
          <H2 title-italic="What " title-reg="we do" class="pt-8 pb-12" color-italic="menu" color-reg="menu" :thin='true'/>
            <p class="font-regular text-lg text-white">
              The world of handcrafted musical instruments has been facing for many years the problem of the identification and authenticity of musical instruments, especially for the newly built ones.
              Luthiers and makers will have the possibility to register their instruments through good quality images providing historical and technical information. The portal will automatically generate an ID code to link the instrument inserted to the site in a unique way.
              MIR is aimed at verifying the identity of the instrument maker who inserts instruments on the portal and is the only person responsible for guaranteeing its authorship, origin and construction features.
            </p>
            <div v-if="!currentUser.id" class="w-full text-end mt-12">
              <ButtonCta content="Subscribe now &rarr;" color="braun" to="/signup" :stay=true />
            </div>
        </div>
      </Slide>
    </div>
  </section>

  <section class="bg-web-back py-16 text-center">
    <div class="w-[90vw] min-h-[70vh] m-auto flex align-center justify-center">
      <Slide ref="sectionThree" text-align="left" :section="sectionThreeSlide" image="file-tag_def_ridimensione_.webp" class="h-[85%] rounded" order="min-[1200px]:flex-row-reverse" animation="animate-slideIn" :big-image="true">
        <div class="min-[1200px]:w-3/4 w-full text-left">
          <p class="mb-8">
            Musical Instrument Register aims at creating a protection service for the present and the future,
            providing necessary information to identify clearly and unambiguously a handcrafted contemporary
            musical instrument through information provided by the makers themselves. The musical instruments
            will be verified through certificates produced by the authors and/or a unique code provided by MIR.
          </p>
          <ButtonCta content="What is a tag? &rarr;" color="braun" to="/tag" :stay=true />
<!--          <p class="mb-4">As a further protection service, MIR is pleased to offer a technology which is able to verify with complete independence the authenticity and the history of any musical instrument of the portal through an Anti-Counterfeiting TAG. Without downloading any applications, the TAG will be read by a smartphone or a tablet and it will be possible to be connected to the portal.-->
<!--            Through the additional payment service of Anti-Counterfeiting TAGs it is possible to ensure the retention of data on a long-term basis.-->
<!--          </p>-->
          <p class="mt-16 mb-4">MIR is also available in order to provide the following services:</p>
          <NumberedList :section="sectionThreeSlide" animation="animate-slideInRev" number="01"
                        content="Cataloguing service for private and public collections with the possibility to provide evaluations, estimations, pictures of instruments of all kinds"/>
          <NumberedList :section="sectionThreeSlide" animation="animate-slideInRevMoreDelay" number="02"
                        content="Advice for the protection and maintenance of the instruments"/>
          <NumberedList :section="sectionThreeSlide" animation="animate-slideInRevMoreMoreDelay" number="03"
                        content="Insurance consulting"/>
        </div>
      </Slide>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>