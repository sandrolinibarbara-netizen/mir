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
  <NuxtLink :to="`${to}`" :class="`${active?'font-bold':''} text-white px-4 py-2 text-sm font-regular hover:font-bold`">{{upperContent}}</NuxtLink>
</template>

<style scoped lang="scss">

</style>