<script setup lang="ts">
type ButtonCta = {
  content: string,
  color: string,
  to?: string
}
  const props = defineProps<ButtonCta>()
</script>

<template>
  <NuxtLink :to="`${props.to ?? '/'}`" :class="`bg-${props.color} rounded text-lg text-slate-50 px-6 py-2 font-regular w-fit`">{{content}}</NuxtLink>
</template>

<style scoped lang="scss">

</style>