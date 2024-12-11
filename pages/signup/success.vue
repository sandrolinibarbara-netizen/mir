<script setup lang="ts">
  definePageMeta({
    middleware: "auth"
  })
  const userStore = useUserStore();
  const {currentUser} = storeToRefs(userStore);
</script>

<template>
  <section class="w-[90vw] m-auto h-screen flex flex-col justify-center align-center">
    <div>
      <H2 title-italic="Signup" title-reg="Successful!" class="pt-8 pb-12 flex align-baseline justify-center flex-wrap" color-italic="slate-950" color-reg="slate-950"/>
    </div>

    <div class="text-sm w-full flex flex-col align-center justify-center">
      <NuxtLink :to='`/personal-area/temporary/${currentUser.id}`' class="text-braun">Go to your personal area</NuxtLink>
      <div class="my-4 w-[200px]" style="border-bottom: #0f172a solid 1px"></div>
      <p>Go back to <NuxtLink to="/" class="text-braun">home</NuxtLink></p>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>