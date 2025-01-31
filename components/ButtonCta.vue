<script setup lang="ts">
type ButtonCta = {
  content: string,
  color: string,
  to?: string,
  class?: string,
  border?: boolean,
  onclick?: () => void,
  click?: boolean,
  stay?: boolean
}
  const props = defineProps<ButtonCta>()
  const textBorderColor = computed(() => {
    switch(props.color) {
      case 'h-orange':
        return {border: '#D4712F', text: '#24110A'};
      case 'braun':
        return {border: '#61524C', text: '#f8fafc'}
    }
  })
</script>

<template>
  <button v-if="!props.to && !props.click" type="submit" :class="`${!props.border ? `bg-${props.color}` : ''} rounded text-lg px-6 py-2 font-regular w-fit`" :style="props.border ? `border: ${textBorderColor.border} solid 1px; color: ${textBorderColor.border}` : `color: ${textBorderColor.text}`">
    {{content}}
  </button>
  <button v-else-if="!props.to && props.click" @click="onclick" type="button" :class="`${!props.border ? `bg-${props.color}` : ''} rounded text-lg px-6 py-2 font-regular w-fit`" :style="props.border ? `border: ${textBorderColor.border} solid 1px; color: ${textBorderColor.border}` : `color: ${textBorderColor.text}`">
    {{content}}
  </button>
  <NuxtLink v-else :target="`${stay ? '_self' : '_blank'}`" :to="`${props.to ?? '/'}`" :class="`${!props.border ? `bg-${props.color} text-slate-50` : ''} ${props.class} rounded text-lg px-6 py-2 font-regular w-fit`" :style="props.border ? `border: ${textBorderColor.border} solid 1px; color: ${textBorderColor.border}` : ''">
    <slot/>
    {{content}}
  </NuxtLink>
</template>

<style scoped lang="scss">

</style>