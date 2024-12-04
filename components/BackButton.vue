<script setup lang="ts">
  type BackButton = {
    background: string,
    content: string,
    to?: string,
    back?: boolean
  }

  const props = defineProps<BackButton>();

  const colorText = computed(() => {
    if(props.background === 'bg-menu' || props.background === 'bg-transparent') {
      return 'text-slate-950'
    } else {
      return 'text-white'
    }
  })
</script>

<template>
  <button v-if="back" @click="$router.back()" :class="`${background} px-2 py-2 text-sm rounded ${colorText}`">&larr; {{content}}</button>
  <NuxtLink v-else :to="to" :class="`${background} px-2 py-2 text-sm rounded ${colorText}`">&larr; {{content}}</NuxtLink>
</template>

<style scoped lang="scss">

</style>