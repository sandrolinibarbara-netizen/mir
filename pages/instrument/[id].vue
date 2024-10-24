<script setup lang="ts">
const router = useRoute();
const id = router.params.id;
const {data: instrument, status} = useFetch(`/api/instruments/${id}`)

</script>

<template>
  <section>
    <div v-if="status === 'pending'" class="text-9xl h-screen text-slate-950 flex align-center justify-center pt-32 font-regular">Loading...</div>
    <div v-else class="w-[90vw] m-auto flex flex-col gap-12 align-center justify-center pt-16 pb-16">
      <div class="flex align-center justify-center gap-12 h-[70vh]">
      <InstrumentCard
                    :name="`${instrument[0][0].name}`"
                    :owner="`${instrument[0][0].owner.name? instrument[0][0].owner.name + ' ' + instrument[0][0].owner.lastname : instrument[0][0].owner.company}`"
                    :description="`${instrument[0][0].description}`"
                    :year=instrument[0][0].yearOfConstruction
                    :varnish="`${instrument[0][0].varnish}`"
                    :color="`${instrument[1][0].name === 'Constructor' ? 'h-orange' : 'braun'}`"
                    :size="`${instrument[0][0].measurements['width']}cm x ${instrument[0][0].measurements['height']}cm x ${instrument[0][0].measurements['depth']}cm`"/>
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
