<script setup lang="ts">
  const props = defineProps({
    to: String,
    content: String,
    color: String
  })

  const router = useRoute();
  const active = computed(() => router.path === props.to);
  const color = computed(() => {
    if(props.color === 'Admin') {
      return 'bg-active-menu-admin'
    } else if(props.color === 'Constructor') {
      return 'bg-active-menu-constructor'
    } else if(props.color === 'Collector') {
      return 'bg-active-menu-collector'
    } else {
      return 'bg-active-menu-visitor'
    }
  })

  const upperContent = computed(() => props.content?.toUpperCase())
</script>

<template>
  <NuxtLink :to="`${to}`" :class="`mx-2 my-1 rounded ${active?`font-bold ${color}`:''} text-white px-4 py-2 text-sm font-regular hover:font-bold hover:${color}`">{{upperContent}}</NuxtLink>
</template>

<style scoped lang="scss">

</style>