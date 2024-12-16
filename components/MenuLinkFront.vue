<script setup lang="ts">
type MenuLink = {
  to: string,
  content: string,
}
  const props = defineProps<MenuLink>()

</script>

<template>
  <NuxtLink v-if="to" :to="`${to}`" class="w-full min-[940px]:w-auto rounded text-center min-[940px]:pb-1 text-slate-950 hover:bg-menu/50 min-[940px]:hover:bg-transparent">{{content}}</NuxtLink>
</template>

<style scoped lang="scss">

</style>