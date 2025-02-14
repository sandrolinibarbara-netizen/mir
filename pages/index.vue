<script setup lang="ts">

const {data: instruments, status} = useLazyFetch('/api/instruments/top');
console.log(instruments.value)
const currentPage = ref(1)
const topDisplayed = computed(() => instruments.value.slice((currentPage.value-1)*4,(currentPage.value-1)*3+4))

const sectionTwo = ref(null);
const sectionTwoSlide = ref(false);

const sectionThree = ref(null);
const sectionThreeSlide = ref(false);

const sectionFour = ref(null);
const sectionFourSlide = ref(false);

const sectionFive = ref(null);
const sectionFiveSlide = ref(false);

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

useIntersectionObserver(
    sectionFour,
    ([entry], observerElement) => {
      if(sectionFourSlide.value) {
        return;
      } else {
        sectionFourSlide.value = entry?.isIntersecting || false;
      }
    },
)

useIntersectionObserver(
    sectionFive,
    ([entry], observerElement) => {
      if(sectionFiveSlide.value) {
        return;
      } else {
        sectionFiveSlide.value = entry?.isIntersecting || false;
      }
    },
)

function nextPage() {
  document.getElementById('topInstruments')?.classList.add('fadeToBlack');
  setTimeout(() => {
    if(currentPage.value === Math.ceil(instruments.value.length/4)) {
      currentPage.value = 1;
    } else {
      currentPage.value = currentPage.value + 1
    }
  }, 1000);
  setTimeout(() => document.getElementById('topInstruments')?.classList.remove('fadeToBlack'), 2000)
}

function prevPage() {
  document.getElementById('topInstruments')?.classList.add('fadeToBlack');
  setTimeout(() => {
    if(currentPage.value === 1) {
      currentPage.value = Math.ceil(instruments.value.length/4);
    } else {
      currentPage.value = currentPage.value - 1
    }
  }, 1000);
  setTimeout(() => document.getElementById('topInstruments')?.classList.remove('fadeToBlack'), 2000)
}

</script>
<template>
  <section class="h-screen w-screen relative text-center">
    <img class="absolute z-0 object-cover object-center h-screen w-screen" src="@/assets/images/da465aa15acdd84de8687aa450df1300.jpeg" alt="hero-violin"/>
    <div class="relative z-10 w-full" style="top:55%; transform:translateY(-55%);">
    <h1 class="flex flex-col justify-center align-center">
      <span class="inline-block font-italic text-h-orange text-9xlb font-extralight"><em>Welcome</em></span>
      <span class="inline-block font-regular text-menu text-8xl w-[75%] sm:w-full">in the world of MIR</span>
    </h1>
      <p class="font-italic text-menu text-3xl font-extralight opacity-50 mt-2 h-[44px]"></p>
    </div>
    <p class="relative z-10 font-italic text-menu text-3xl font-extralight opacity-50" style="bottom:-70%;">Scroll</p>
  </section>

  <section ref="sectionTwo" class="bg-web-back py-16">
    <div class="min-h-[30vh] min-[940px]:h-[70vh] w-[90vw] flex m-auto gap-20 align-center justify-center">
      <div v-on:animationend="removeClass($event)" :class="`${sectionTwoSlide ? 'animate-slideIn' : ''} opacity-nope button-gap min-[1200px]:w-1/5 min-[940px]:w-2/4 w-full mx-12 flex flex-col gap-8`">
        <p class="text-2.5xl font-regular text-braun">Start by publishing your instruments
          to create a
          globally-tiered archive of tools under the guidance of industry experts to create the largest digital archive from past to future</p>
        <div class="w-full min-[940px]:w-fit text-end">
          <ButtonCta to="/signup" content="Sign up now &rarr;" color="braun"/>
        </div>
      </div>
      <div v-if="status === 'pending'" class="w-3/5 h-full flex gap-12 align-center">Loading...</div>
      <div v-else v-on:animationend="removeClass($event)" :class="`${sectionTwoSlide ? 'animate-slideInRev' : ''} opacity-nope min-[1200px]:w-3/5 w-2/4 min-[940px]:flex inline-block hidden h-full gap-12 align-center`">
        <img class="hidden min-[1200px]:inline-block h-full w-2/5 object-cover rounded" :src="instruments[0].previewImage.url" :alt="instruments[0].previewImage.name"/>
        <InstrumentCard
            width="w-full"
            :name="`${instruments[0].name}`"
            :owner="`${instruments[0].owner.collectionType ? instruments[0].owner.company : instruments[0].owner.name + ' ' + instruments[0].owner.lastname}`"
            :type="`${instruments[0].type.name}`"
            :instrument="instruments[0]"
            />
      </div>
    </div>
  </section>

  <section class="bg-web-back py-16 text-center">
    <div class="min-[800px]:h-[80vh] w-[90vw] m-auto flex flex-col align-center justify-center">
      <H2 ref="sectionThree" title-italic="Most" title-reg="Recent" v-on:animationend="removeClass($event)" :class="`${sectionThreeSlide ? 'animate-slideInSlow' : ''} opacity-nope pt-8 pb-12`" color-italic="h-orange" color-reg="h-orange" :thin='true'/>
      <div class="w-full">
        <div v-if="status === 'pending'">Loading...</div>
        <div v-else v-on:animationend="removeClass($event)" :class="`${sectionThreeSlide ? 'animate-slideInSlow' : ''} opacity-nope flex align-center gap-4 w-full`">
          <div v-if="instruments.length > 4" @click='prevPage' class="rounded-circle p-2 bg-white cursor-pointer">
            <Left/>
          </div>
          <ul id="topInstruments" class="flex gap-4 mt-16 w-full justify-start flex-wrap align-center">
            <SliderItem v-for="instrument in topDisplayed" :id="instrument.owner.collectionType === true || instrument.owner.collectionType === false ? `/instrument/public/${instrument.objectId}?type=collectors` : `/instrument/public/${instrument.objectId}?type=constructors` " :url="instrument.previewImage.url" :instrument="instrument.name" :author="instrument.owner.collectionType === true || instrument.owner.collectionType === false ? instrument.owner.company : instrument.owner.name + ' ' + instrument.owner.lastname"/>
          </ul>
          <div v-if="instruments.length > 4" @click='nextPage' class="rounded-circle p-2 bg-white cursor-pointer">
            <Right/>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="bg-chocolate py-8">
    <div ref="sectionFour" class="w-[90vw] min-h-[40vh] flex flex-col align-center justify-center m-auto">
      <HomeNav section="Archive" subSection="Instrument Makers" :classes="`${sectionFourSlide ? 'animate-slideIn' : ''} opacity-nope`"/>
      <HomeNav section="Archive" subSection="Collectors" :classes="`${sectionFourSlide ? 'animate-slideInMoreDelay' : ''} opacity-nope`"/>
      <HomeNav section="Guide &" subSection="Rules" :classes="`${sectionFourSlide ? 'animate-slideInMoreMoreDelay' : ''} opacity-nope`"/>
    </div>
  </section>

  <section ref="sectionFive" class="bg-chocolate pt-32 pb-16 slide">
    <div class="w-[90vw] m-auto align-center justify-center">
      <Slide order="min-[1200px]:flex-row" :section="sectionFiveSlide" animation="animate-slideInRev">
        <p v-on:animationend="removeClass($event)" :class="`${sectionFiveSlide ? 'animate-slideIn' : ''} opacity-nope min-[1200px]:w-2/4 w-[90%] font-regular text-menu text-1.5xl`">
          From many years, the question of the identification and the authenticity of the musical instruments – especially the ones of recent construction - in the word of lutherie has become ever more pressing.<br/>
          M.I.R. S.r.l. has been created in order to share differences experiences in the world of lutherie, with the common aim to offer the professional insiders – and all the other subjects, that it need – the essential information to identify a specific musical instrument in the most definitive and incontestable way, through information provided from the same luthiers.<br/>
          Luthiers and collectors can register the instruments directly, through high-definition images complete with every historical and technical information. Then the platform will assign them an ID-Code. This unique code will be used from the manufacturer in order to identify the instrument more specifically.<br/>
          Our task is to verify the identity of the subject who registers the instruments in the platform – he will be the one who can guarantee the authorship, the origin and the manufacture of the instruments. No one else except the manufacturer can register information about the instrument.
        </p>
      </Slide>
    </div>
  </section>

  <section class="bg-web-back pb-16 pt-20">
    <div class="w-[80vw] m-auto justify-center">
      <H2 title-italic="Subscription" title-reg="Plans" class="pt-8 pb-12" color-italic="braun" color-reg="braun"/>
      <p class="text-slate-950 w-full text-0.5xl font-light">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a consequat sapien, at sodales augue. Nullam pellentesque non elit quis lobortis.
        Praesent rhoncus metus porta sagittis lacinia. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <div class="flex w-full justify-center gap-4 pt-16 flex-wrap">
        <SubPlan name="Visitor" :price=20 :checked=4 :month="true"/>
        <SubPlan name="Instrument Maker" :price=120 :checked=8 />
        <SubPlan name="Collector" :price=120 :checked=10 />
      </div>
    </div>
  </section>

  <section class="bg-web-back py-16">
    <div class="w-[80vw] m-auto flex flex-col align-center justify-center pb-8">
     <ContactForm title="Questions?" title-align="center"/>
    </div>
  </section>

</template>

<style>
.fadeToBlack {
  animation-name: toBlack;
  animation-duration: 2s;
}
@keyframes toBlack {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}

@media all and (min-width: 1200px){
  .button-gap {
    gap: 6rem
  }
}

@media all and (min-width: 940px){
  .button-gap {
    margin-right: 0;
    margin-left: 6rem;
  }
}

@media all and (min-width: 1200px){
  .slide {
    padding-top: 4rem;
  }
}
</style>
