<script setup lang="ts">
definePageMeta({
  middleware: "auth"
})
const userStore = useUserStore();
const {currentUser} = storeToRefs(userStore);

const link = computed(() => {
  if(!currentUser.value.role) {
    return '/personal-area/temporary/' + currentUser.value.id
  } else if(currentUser.value.role === 'Admin') {
    return '/personal-area/users'
  } else {
    return '/personal-area/profile/' + currentUser.value.id
  }
})
</script>

<template>
  <section class="w-[90vw] m-auto h-screen flex flex-col justify-center align-center">
    <div>
      <H2 title-italic="Login" title-reg="Successful!" class="pt-8 pb-12 flex align-baseline justify-center flex-wrap" color-italic="slate-950" color-reg="slate-950"/>
    </div>

    <div class="text-sm w-full flex flex-col align-center justify-center">
      <NuxtLink :to=link class="text-braun">Go to your <span class="underline">personal area</span></NuxtLink>
      <div class="my-4 w-[200px]" style="border-bottom: #0f172a solid 1px"></div>
      <NuxtLink to="/" class="text-braun">Go back to <span class="underline">home</span></NuxtLink>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>