<script setup lang="ts">

import {navigate} from "@/composables/navigate";

const router = useRoute();
const id = router.params.id;
const userStore = useUserStore();
const {currentUser} = storeToRefs(userStore);

if(!currentUser.value.role) {
  await navigate('/archive-denied');
}

const roleStore = useRoleListStore();
const {role, users} = storeToRefs(roleStore);
const instrument = computed(() => {
  for(let i = 0; i < users.value.length; i++) {
    for(let j = 0; j < users.value[i].instruments.length; j++)
      if(users.value[i].instruments[j].objectId === id) {
        users.value[i].instruments[j].owner = users.value[i].name + ' ' + users.value[i].lastname ?? users.value[i].name.company;
        return users.value[i].instruments[j];
      }
  }
  return null;
})
const links = ref([]);
const pics = ref([]);
const audios = ref([]);
const showFullPicModal = ref(false);
const carouselIndex = ref(0);
const carouselImage = ref({src:'/', alt:''})
const {data: media, status: mediaStatus} = useLazyFetch(`/api/instruments/media/${id}`, {
  transform: (data) => {
    data.forEach(el => {
      switch(el.type) {
        case 'link':
          links.value.push(el);
          break;
        case 'image':
          pics.value.push(el);
          break;
        case 'audio':
          audios.value.push(el);
          break;
      }
    });

  }
})

function toggleModal(i:number) {
  carouselIndex.value = i;
  carouselImage.value.alt = pics.value[carouselIndex.value].name;
  carouselImage.value.src = pics.value[carouselIndex.value].file.url;
  showFullPicModal.value = true;
}
function changeIndex(step:'previous'|'next') {
  if(step === 'previous') {
    carouselIndex.value--;
    if(carouselIndex.value < 0) {
      carouselIndex.value = pics.value.length - 1
    }
  } else {
    carouselIndex.value++;
    if(carouselIndex.value > pics.value.length - 1) {
      carouselIndex.value = 0
    }
  }
  carouselImage.value.alt = pics.value[carouselIndex.value].name;
  carouselImage.value.src = pics.value[carouselIndex.value].file.url;
}
function closeModal() {
  showFullPicModal.value = false;
}

</script>

<template>
  <section>
    <div v-if="instrument === null" class="text-9xl h-screen text-slate-950 flex align-center justify-center pt-32 font-regular">No instrument was found.</div>
    <div v-else class="w-[85vw] m-auto pt-16 pb-16">
      <div class="w-full mt-8 relative z-50">
        <BackButton content="Back" background="bg-transparent" :back="true"/>
      </div>
      <div class="sticky top-28 w-full flex justify-end">
        <InstrumentCard
            width="w-[40%]"
            :name="`${instrument.name}`"
            :owner="`${instrument.owner}`"
            :type="`${instrument.type.name}`"
            :description="`${instrument.description}`"
            :yearOfConstruction=instrument.yearOfConstruction
            :varnish="`${instrument.varnish}`"
            :bottom="`${instrument.bottom}`"
            :strips="`${instrument.strips}`"
            :board="`${instrument.board}`"
            :topWidth="`${instrument.topWidth}`"
            :centralWidth="`${instrument.centralWidth}`"
            :bottomWidth="`${instrument.bottomWidth}`"
            :tag="`${instrument.tag}`"
            :fork="`${instrument.fork}`"
            :bridge="`${instrument.bridge}`"
            :color="`${role === 'constructors' ? 'h-orange' : 'braun'}`"
            :measurements="`${instrument.measurements['width']} x ${instrument.measurements['height']} x ${instrument.measurements['depth']}`"/>
      </div>
      <div class="w-[50vw] flex flex-col gap-4 align-center overflow-y-scroll mb-[-35em] invisible-bars" style="transform: translateY(-35em)">
        <div v-if="pics.length > 0" v-for="(pic, i) in pics" :key="pic.name" class="h-[50vw] w-[30vw]">
          <button @click="toggleModal(i)">
            <img class="object-cover object-center rounded h-[50vw] w-[30vw]" :src="pic.file.url" alt="subscribe-violin"/>
          </button>
        </div>
        <div v-else>
          <img class="object-cover object-center rounded h-[50vw] w-[30vw]" :src="instrument.previewImage.url" alt="subscribe-violin"/>
        </div>
      </div>
    </div>
  </section>
  <div id="modal-request" :class="`${showFullPicModal ? '' : 'hidden'} w-full h-full flex align-center justify-center fixed top-0 left-0 bg-slate-800/50 z-50`">
    <div class="rounded bg-white shadow-lg max-w-[80vw] max-h-[80vh] overflow-auto relative stylish-bars" id="div-img" style="border: solid 12px #FFFFFF; border-radius: 8px">
      <div class="fixed top-10 right-[8.5vw] rounded-full bg-slate-50 p-1 cursor-pointer" @click="closeModal">
        <Close class="w-6 h-6"/>
      </div>
      <div class="fixed w-[90vw] flex justify-between align-center" style="transform: translate(-50%, -50%); top: 50%; left: 50%">
        <div class="rounded-full bg-slate-50 p-1 cursor-pointer" @click="changeIndex('previous')">
          <Left class="w-6 h-6"/>
        </div>
        <div class="rounded-full bg-slate-50 p-1 cursor-pointer" @click="changeIndex('next')">
          <Right class="w-6 h-6"/>
        </div>
      </div>
      <img id="img-preview" :src="carouselImage.src" :alt="carouselImage.alt" class="rounded"/>
    </div>
  </div>
  <section>
    <div class="w-[90vw] m-auto mt-20 py-16" style="border-bottom: #61524C solid 1px; border-top: #61524C solid 1px">
      <div class="flex w-full gap-[10vw]">
        <H2 title-italic="Link" title-reg="Video" class="pb-12" color-italic="h-orange" color-reg="h-orange"/>
        <div class="flex flex-col gap-2">
          <ButtonCta v-for="link in links" :key="link.name" :to="link.name" color="h-orange" :content="link.display" :border="true" class="max-w-[90%]"/>
        </div>
      </div>
    </div>
  </section>
  <section class="z-0">
    <div class="w-[90vw] m-auto py-16">
      <div class="flex w-full gap-[15vw] flex-row-reverse">
        <H2 title-italic="File" title-reg="Audio" class="pb-12" color-italic="braun" color-reg="braun"/>
        <div class="flex flex-col gap-2">
          <audio v-for="audio in audios" :key="audio.name" :src="audio.file.url" controls>
          </audio>
        </div>
      </div>
    </div>
  </section>
</template>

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
</style>
