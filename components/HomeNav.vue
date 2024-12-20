<script setup lang="ts">
type HomeNav = {
  section: string,
  subSection: string,
  classes?: string
}

const props = defineProps<HomeNav>()

  const link = computed(() => {
    if(props.subSection === 'Instrument Makers') {
      return '/constructors/persona'
    } else if(props.subSection === 'Collectors') {
      return '/collectors/persona'
    } else {
      return '/guide'
    }
  })

function removeClass(event) {
  const element = event.target;
  element.classList.remove('opacity-nope')
}
</script>

<template>
  <div v-on:animationend="removeClass($event)"  :class="`${classes} home-nav flex flex-col gap-8 min-[940px]:flex-row min-[940px]:justify-between align-center w-full py-8 px-4`" style="border-bottom: solid 1px #EFEFEF">
    <H2 :title-italic="`${section}`" :title-reg="`${subSection}`" class="mr-4 flex flex-col align-center min-[940px]:block" color-italic="h-orange" color-reg="menu" :thin='true' :centered="true"/>
    <NuxtLink :to="`${link}`"><button class="text-h-orange rounded px-4 py-2" style="border: #d4712f solid 2px">GO TO SECTION &rarr;</button></NuxtLink>
  </div>
</template>

<style scoped lang="scss">
@media all and (min-width: 940px){
  .home-nav {
    gap: 0;
  }
}
</style>