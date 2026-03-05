<script setup lang="ts">

import Slideshow from "@/components/Slideshow.vue";
import { nextTick } from 'vue';

definePageMeta({
  middleware: 'private-instrument'
})

const router = useRoute();
const id = router.params.id;
const roleStore = useRoleListStore();
const {role} = storeToRefs(roleStore);

const fetchedInstrument = ref();
const status = ref();
const links = ref([]);
const pics = ref([]);
const audios = ref([]);

const slideshow = ref(null);
const toggleModal = (i:number) => {
  slideshow.value.toggleModal(i)
}

onMounted(async () => {

  status.value = 'pending';
  const data = await $fetch(`/api/instruments/all/${id}`);

  if(!data.instrument) {
    await navigateTo('/');
  }

  fetchedInstrument.value = data.instrument;

  data.media.forEach(el => {
    switch(el.type) {
      case 'link':
        links.value.push(el);
        break;
      case 'image':
        pics.value.push(el);
        console.log(pics.value)
        break;
      case 'audio':
        audios.value.push(el);
        break;
    }
  });

  status.value = 'success';

  await nextTick();

  if(window.innerWidth > 1000) {
    const lines = document.getElementById('bio').getBoundingClientRect().height / (11 * 1.25);
    const titleLines = Math.floor(document.getElementById(fetchedInstrument.value.name).getBoundingClientRect().height / 48)
    const fullRows = document.getElementsByClassName('full-row');
    const halfRows = document.getElementsByClassName('half-row');
    const totalRows = fullRows.length + (Math.ceil(halfRows.length / 2));

    const titleHeight = (titleLines - 1) * 48;
    const bioHeight = (((13 - lines) * 13.75) + ((7 - totalRows) * 30.75)) - 550 - titleHeight;
    const gallery = document.getElementsByClassName('gallery');
    gallery[0].style.transform = "translateY(" + bioHeight + "px)";
    gallery[0].style.marginBottom = bioHeight + "px";
  }
});

</script>

<style scoped lang="scss">
/* Width */
.invisible-bars::-webkit-scrollbar {
  height: 0;
  width: 0;
}

/* Track */
.invisible-bars::-webkit-scrollbar-track {
  border-radius: 0;
}

/* Handle */
.invisible-bars::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 0;
}

/* Handle on hover */
.invisible-bars::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

#div-img img {
  width: auto;
  height: auto;
  max-width: fit-content;
}

/* Width */
.stylish-bars::-webkit-scrollbar {
  height: 7px;
  width: 7px;
}

/* Track */
.stylish-bars::-webkit-scrollbar-track {
  border-radius: 10px;
}

/* Handle */
.stylish-bars::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}

/* Handle on hover */
.stylish-bars::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

.gallery {
  transform: translateY(0px);
  margin-bottom: 0;
}

@media all and (min-width:1000px) {
  .gallery {
    transform: translateY(-628.25px);
    margin-bottom: -628.25px;
    width: 50vw;
    flex-direction: column;
    padding-top: 4rem;
    margin-top: 0 !important;
  }
}
</style>

<template>
  <div v-if="fetchedInstrument && status === 'success'">
    <section>

      <div class="w-[85vw] m-auto pt-16 pb-16">
        <div class="w-full mt-8 relative z-50">
          <BackButton content="Back" :back="true"/>
        </div>
        <div class="static min-[1000px]:sticky top-28 w-full flex justify-end">
          <InstrumentCard
              width="w-full min-[1000px]:w-[40%]"
              :name="`${fetchedInstrument.name}`"
              :owner="`${fetchedInstrument.owner}`"
              :type="`${fetchedInstrument.type.name}`"
              :instrument="fetchedInstrument"
              :color="`${role === 'constructors' ? 'h-orange' : 'braun'}`"
          />
        </div>
        <div class="w-full flex flex-wrap gap-4 align-center justify-center overflow-y-scroll invisible-bars gallery mt-8">
          <div v-if="pics.length > 0" v-for="(pic, i) in pics" :key="pic.name" class="h-[100vw] min-[600px]:h-[50vw] w-screen min-[600px]:w-[40vw] min-[1000px]:w-[30vw]">
            <button @click="toggleModal(i)">
              <img class="object-cover object-center rounded h-[100vw] min-[600px]:h-[50vw] w-screen min-[600px]:w-[40vw] min-[1000px]:w-[30vw]" :src="pic.file.url" alt="subscribe-violin"/>
            </button>
          </div>
          <div v-else>
            <img class="object-cover object-center rounded h-[50vw] w-[30vw]" :src="fetchedInstrument.previewImage.url" alt="subscribe-violin"/>
          </div>
        </div>
      </div>
      <Slideshow :data=pics type='instrument' ref="slideshow"/>

    </section>
    <section>
      <div class="w-[90vw] m-auto mt-20 py-16" style="border-bottom: #61524C solid 1px; border-top: #61524C solid 1px">
        <div class="flex w-full gap-8 flex-col min-[800px]:flex-row">
          <H2 title-italic="Link" title-reg="Video" class="pb-6 less-padding w-full min-[800px]:w-1/4 min-[800px]:text-left text-center" color-italic="h-orange" color-reg="h-orange"/>
          <div class="flex flex-col gap-2 min-[1000px]:w-2/4 min-[800px]:w-3/4 w-full align-center">
            <ButtonCta v-for="link in links" :key="link.name" :to="link.name" color="h-orange" :content="link.display" :border="true" class="max-w-[90%]"/>
          </div>
          <div class="w-1/4 hidden min-[1000px]:block" aria-hidden="true"></div>
        </div>
      </div>
    </section>
    <section class="z-0">
      <div class="w-[90vw] m-auto py-16">
        <div class="flex flex-col min-[800px]:flex-row-reverse w-full gap-8">
          <H2 title-italic="File" title-reg="Audio" class="pb-6 less-padding min-[800px]:text-right text-center w-full min-[800px]:w-1/4" color-italic="braun" color-reg="braun"/>
          <div class="flex flex-col gap-2 min-[800px]:w-3/4 min-[1000px]:w-2/4 w-full align-center">
            <audio v-for="audio in audios" :key="audio.name" :src="audio.file.url" controls></audio>
          </div>
          <div class="w-1/4 hidden min-[1000px]:block" aria-hidden="true"></div>
        </div>
      </div>
    </section>
  </div>
  <div v-else-if="!fetchedInstrument && status === 'success'" class="text-9xl h-screen text-slate-950 flex align-center justify-center pt-32 font-regular">No instrument was found.</div>
  <div v-else class="text-9xl h-screen text-h-orange flex align-center justify-center pt-32 font-regular"><Loader/></div>

</template>
