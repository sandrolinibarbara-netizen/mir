<script setup lang="ts">
definePageMeta({
  layout: 'no-user',
})
const userStore = useUserStore();
const {errorMessage, isLoggingOut} = storeToRefs(userStore);
</script>

<template>
  <section>
    <div v-if="isLoggingOut === true" class="w-[90vw] m-auto h-screen flex flex-col justify-center align-center">
      <div>
        <H2 title-italic="Logging " title-reg="out..." class="pt-8 pb-12 flex align-baseline justify-center flex-wrap" color-italic="slate-950" color-reg="slate-950"/>
      </div>
      <Loader/>
    </div>

    <div v-else-if="isLoggingOut === false && errorMessage !== ''" class="w-[90vw] m-auto h-screen flex flex-col justify-center align-center">
      <div>
        <H2 title-italic="Something went " title-reg="wrong" class="pt-8 pb-12 flex align-baseline justify-center flex-wrap" color-italic="slate-950" color-reg="slate-950"/>
      </div>

      <div class="text-sm w-full flex flex-col align-center justify-center">
        <p>An error occurred. Please try again later.</p>
        <p>Go back to <NuxtLink to="/" class="text-braun underline">home</NuxtLink></p>
      </div>
    </div>

    <div v-else class="w-[90vw] m-auto h-screen flex flex-col justify-center align-center">
      <div>
        <H2 title-italic="Logout " title-reg="Successful!" class="pt-8 pb-12 flex align-baseline justify-center flex-wrap" color-italic="slate-950" color-reg="slate-950"/>
      </div>

      <div class="text-sm w-full flex flex-col align-center justify-center">
        <p>Go back to <NuxtLink to="/" class="text-braun underline">home</NuxtLink></p>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>