<script setup lang="ts">
definePageMeta({
  layout: 'error',
})
</script>

<template>
  <h1 class="text-9xl font-italic font-thin">Ooops...</h1>
  <h3 class="text-2.5xl font-regular w-[40%] text-center">This area is restricted to subscribed and logged in users.</h3>
  <NuxtLink to="/" class="font-regular">&larr; Go back to <span class="underline">home</span></NuxtLink>
</template>

<style scoped lang="scss">

</style>