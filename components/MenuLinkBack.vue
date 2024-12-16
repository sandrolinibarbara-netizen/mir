<script setup lang="ts">
type MenuLink = {
  to?: string,
  onclick?: () => void
  content: string,
  color: string
}
  const props = defineProps<MenuLink>()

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
  <NuxtLink v-if="to" :to="`${to}`" :class="`mx-2 my-1 rounded ${active?`font-bold ${color}`:''} text-white px-4 py-2 text-sm font-regular hover:font-bold hover:${color}`">{{upperContent}}</NuxtLink>
  <button v-else @click="onclick" :class="`mx-2 my-1 rounded ${active?`font-bold ${color}`:''} text-white text-left px-4 py-2 text-sm font-regular hover:font-bold hover:${color}`">{{upperContent}}</button>
</template>

<style scoped lang="scss">

</style>