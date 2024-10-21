<script setup lang="ts">
  const props = defineProps({
    section: String,
    subSection: String,
  })

  const link = computed(() => {
    if(props.subSection === 'Instrument Makers') {
      return '/constructors/persona'
    } else if(props.subSection === 'Collectors') {
      return '/collectors/persona'
    } else {
      return '/guide'
    }
  })
</script>

<template>
  <div class="flex justify-between align-center w-full py-8 border-b border-menu px-4">
    <H2 :title-italic="`${section}`" :title-reg="`${subSection}`" class="mr-4" color-italic="h-orange" color-reg="menu" :thin='true'/>
    <NuxtLink :to="`${link}`"><button class="text-h-orange rounded px-4 py-2" style="border: #d4712f solid 2px">GO TO SECTION &rarr;</button></NuxtLink>
  </div>
</template>

<style scoped lang="scss">

</style>