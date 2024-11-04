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

</script>

<template>
  <section>
    <div v-if="instrument === null" class="text-9xl h-screen text-slate-950 flex align-center justify-center pt-32 font-regular">No instrument was found.</div>
    <div v-else class="w-[90vw] m-auto flex flex-col gap-12 align-center justify-center pt-16 pb-16">
      <div class="flex align-center justify-center gap-12 h-[70vh]">
      <InstrumentCard
                    :name="`${instrument.name}`"
                    :owner="`${instrument.owner}`"
                    :description="`${instrument.description}`"
                    :year=instrument.yearOfConstruction
                    :varnish="`${instrument.varnish}`"
                    :color="`${role === 'constructors' ? 'h-orange' : 'braun'}`"
                    :size="`${instrument.measurements['width']}cm x ${instrument.measurements['height']}cm x ${instrument.measurements['depth']}cm`"/>
      </div>

      <div class="flex gap-5 flex-wrap align-center pb-16" style="border-bottom: #61524C solid 1px">
        <img class="object-cover object-center h-[85%] w-[32%] rounded" src="@/assets/images/2a62f135df95431cd1d9bd9198447e1a.png" alt="subscribe-violin"/>
        <img class="object-cover object-center h-[85%] w-[32%] rounded" src="@/assets/images/2a62f135df95431cd1d9bd9198447e1a.png" alt="subscribe-violin"/>
        <img class="object-cover object-center h-[85%] w-[32%] rounded" src="@/assets/images/2a62f135df95431cd1d9bd9198447e1a.png" alt="subscribe-violin"/>
        <img class="object-cover object-center h-[85%] w-[32%] rounded" src="@/assets/images/2a62f135df95431cd1d9bd9198447e1a.png" alt="subscribe-violin"/>
      </div>
    </div>
  </section>
  <section>
    <div class="w-[90vw] m-auto pb-16" style="border-bottom: #61524C solid 1px">
      <div class="flex w-full justify-between">
        <H2 title-italic="Link" title-reg="Video" class="pb-12" color-italic="h-orange" color-reg="h-orange"/>
        <iframe class="rounded" width="560" height="315" src="https://www.youtube.com/embed/RQUy1eyns_Y?si=Ykh9OZiZ_SLf3X1-" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  </section>
  <section>
    <div class="w-[90vw] m-auto py-16">
      <div class="flex w-full justify-between flex-row-reverse">
        <H2 title-italic="File" title-reg="Audio" class="pb-12" color-italic="braun" color-reg="braun"/>
        <audio controls src=""></audio>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>
