<script setup lang="ts">
type ButtonCta = {
  content: string,
  color: string,
  to?: string,
  class?: string
}
  const props = defineProps<ButtonCta>()
</script>

<template>
  <button v-if="!props.to" type="submit" :class="`bg-${props.color} text-white rounded text-lg text-slate-50 px-6 py-2 font-regular w-fit`">{{content}}</button>
  <NuxtLink v-else :to="`${props.to ?? '/'}`" :class="`bg-${props.color} ${props.class} rounded text-lg text-slate-50 px-6 py-2 font-regular w-fit`">
    <slot/>
    {{content}}
  </NuxtLink>
</template>

<style scoped lang="scss">

</style>