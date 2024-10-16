<script setup lang="ts">
type Instrument = {
  instrument: unknown
}
  const props = defineProps<Instrument>()
</script>

<template>
  <div class="bg-white rounded flex px-4 py-2 align-center justify-between font-regular">
    <div class="flex align-center gap-12">
      <img class="h-20" src="@/assets/images/2a62f135df95431cd1d9bd9198447e1a.png" alt="instrument-pic"/>
      <p class="w-32">{{props.instrument.name}}</p>
      <p>{{props.instrument.yearOfConstruction}}</p>
    </div>
    <NuxtLink :to="`/instrument/${props.instrument.objectId}`"><button class="rounded px-4 py-2">SEE MORE &rarr;</button></NuxtLink>
  </div>
</template>

<style scoped lang="scss">

</style>