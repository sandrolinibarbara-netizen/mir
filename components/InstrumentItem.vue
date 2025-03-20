<script setup lang="ts">
type Instrument = {
  instrument: unknown
}
  const props = defineProps<Instrument>();
</script>

<template>
  <NuxtLink :to="`/instrument/${props.instrument.objectId}`" class="bg-white rounded flex px-4 py-2 align-center justify-between font-regular">
    <div class="flex align-center justify-between w-full">
      <div class="flex align-center gap-4">
        <div v-if="props.instrument.pics.length > 0" class="gap-2 w-80 hidden min-[720px]:flex">
          <img v-for="pic in props.instrument.pics.slice(0, 3)" :key="pic.name" class="h-44 w-24 object-cover rounded" :src="pic.file.url" alt="instrument-pic"/>
        </div>
        <div v-else>
          <img :key="props.instrument.previewImage.name" class="h-32 w-24 object-cover rounded" :src="props.instrument.previewImage.url" alt="instrument-pic"/>
        </div>
        <div class="min-[720px]:hidden">
          <img :key="props.instrument.previewImage.name" class="h-32 w-24 object-cover rounded" :src="props.instrument.previewImage.url" alt="instrument-pic"/>
        </div>
        <p class="text-center text-medium text-lg">{{props.instrument.name}} ({{props.instrument.year ?? props.instrument.yearOfConstruction}})</p>
      </div>
      <div class="pr-4 text-center text-lg ml-4">SEE MORE &rarr;</div>
    </div>
</NuxtLink>
</template>

<style scoped lang="scss">

</style>