<script setup lang="ts">
type Instrument = {
  instrument: unknown
}
  const props = defineProps<Instrument>()
</script>

<template>
  <div class="bg-white rounded flex px-4 py-2 align-center justify-between font-regular">
    <div class="flex align-center justify-between w-full">
      <div class="flex align-center gap-4">
        <img class="h-32 w-24 object-cover rounded" :src="props.instrument.previewImage.url" alt="instrument-pic"/>
        <p class="text-center">{{props.instrument.name}} ({{props.instrument.yearOfConstruction}})</p>
      </div>
      <NuxtLink :to="`/instrument/${props.instrument.objectId}`" class="pr-4 text-center">SEE MORE &rarr;</NuxtLink>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>