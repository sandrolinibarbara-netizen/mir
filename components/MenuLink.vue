<script setup lang="ts">
  const props = defineProps({
    to: String,
    content: String,
  })

  const router = useRoute();
  const active = computed(() => router.path === props.to)

  const upperContent = computed(() => props.content?.toUpperCase())
</script>

<template>
  <NuxtLink :to="`${to}`" :class="`mx-2 my-1 rounded ${active?'font-bold bg-active-menu-link':''} text-white px-4 py-2 text-sm font-regular hover:font-bold hover:bg-active-menu-link`">{{upperContent}}</NuxtLink>
</template>

<style scoped lang="scss">

</style>