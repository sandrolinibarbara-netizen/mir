<script setup lang="ts">
const router = useRoute();
const id = router.params.id;
const {data: instrument, pending: instrumentLoading} = await useFetch(`/api/instruments/${id}`)
</script>

<template>
  <section>
    <div v-if="instrumentLoading">Loading...</div>
    <div v-else class="w-[90vw] m-auto flex gap-12 align-center justify-center pt-32">
    <InstrumentCard
                    :name="`${instrument[0].name}`"
                    :owner="`${instrument[0].owner.name} ${instrument[0].owner.lastname}`"
                    :description="`${instrument[0].description}`"
                    :year=instrument[0].yearOfConstruction
                    :varnish="`${instrument[0].varnish}`"
                    :size="`${instrument[0].measurements['width']}cm x ${instrument[0].measurements['height']}cm x ${instrument[0].measurements['depth']}cm`"/>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>

<!--},-->
<!--size: {-->
<!--default: '##@#@## x ###@#@# x @#@#@#@#@',-->
<!--type: String-->
<!--},-->
<!--})-->