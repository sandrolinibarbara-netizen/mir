<script setup lang="ts">
  const props = defineProps({
    section: String,
    subSection: String,
  })

  const link = computed(() => {
    if(props.subSection === 'Instrument Makers') {
      return '/constructors'
    } else if(props.subSection === 'Collectionists') {
      return '/collectionists'
    } else {
      return '/guide'
    }
  })
</script>

<template>
  <div class="flex justify-between align-center w-full py-8 border-b border-menu px-4">
    <h3>
      <span class="text-h-orange font-italic mr-4 text-8xl font-extralight"><em>{{section}}</em></span>
      <span class="text-menu font-regular text-8xl">{{subSection}}</span>
    </h3>
    <NuxtLink :to="`${link}`"><button class="text-h-orange rounded px-4 py-2" style="border: #d4712f solid 2px">GO TO SECTION &rarr;</button></NuxtLink>
  </div>
</template>

<style scoped lang="scss">

</style>