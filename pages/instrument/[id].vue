<script setup lang="ts">

const router = useRoute();
const id = router.params.id;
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
console.log(instrument)
const links = ref([]);
const pics = ref([]);
const audios = ref([]);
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
console.log(pics)

</script>

<template>
  <section>
    <div v-if="instrument === null" class="text-9xl h-screen text-slate-950 flex align-center justify-center pt-32 font-regular">No instrument was found.</div>
    <div v-else class="w-[85vw] m-auto pt-16 pb-16">
      <div class="sticky top-28 mb-20 w-full flex justify-end">
        <InstrumentCard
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
            :measurements="`${instrument.measurements['width']}cm x ${instrument.measurements['height']}cm x ${instrument.measurements['depth']}cm`"/>
      </div>
        <div class="w-[50vw] flex flex-col gap-4 align-center overflow-y-scroll mb-[-41.5%]" style="transform: translateY(-17.5%)">
          <div v-for="pic in pics" :key="pic.name" class="h-[50vw] w-[50vw]">
            <img class="object-cover object-center rounded h-[50vw] w-[50vw]" :src="pic.file.url" alt="subscribe-violin"/>
          </div>
        </div>

      <div class="flex gap-5 flex-wrap align-center pb-16" style="border-bottom: #61524C solid 1px">
      </div>
    </div>
  </section>
  <section>
    <div class="w-[90vw] m-auto pb-16" style="border-bottom: #61524C solid 1px">
      <div class="flex w-full gap-[10vw]">
        <H2 title-italic="Link" title-reg="Video" class="pb-12" color-italic="h-orange" color-reg="h-orange"/>
        <div class="flex flex-col">
          <NuxtLink v-for="link in links" :key="link.name" :to="link.name">
            {{link.name}}
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
  <section>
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
/* width */
::-webkit-scrollbar {
  height: 0;
  width: 0;
}

/* Track */
::-webkit-scrollbar-track {
  border-radius: 0;
}

/* Handle */
::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 0;
}

/* Handle on hover */
::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>
