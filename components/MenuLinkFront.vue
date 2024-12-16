<script setup lang="ts">
type MenuLink = {
  to: string,
  content: string,
}
  const props = defineProps<MenuLink>()

</script>

<template>
  <NuxtLink v-if="to" :to="`${to}`" class="link w-full min-[940px]:w-auto rounded text-center min-[940px]:pb-1 px-1 text-slate-950 hover:bg-menu/50 min-[940px]:hover:bg-transparent">{{content}}</NuxtLink>
</template>

<style scoped lang="scss">
@media all and (min-width: 940px){
  .link {
    padding-right: 0 !important;
    padding-left: 0 !important
  }
}
</style>