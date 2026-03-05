<script setup lang="ts">

</script>

<template>
  <section class="w-[90vw] m-auto h-screen flex flex-col align-center justify-center">
    <div>
      <H2 title-italic="Email " title-reg="sent!" class="pt-8 pb-12" color-italic="slate-950" color-reg="slate-950"/>
    </div>
    <div class=" w-[80%] min-[500px]:w-[40%] text-center mb-8">
      <p>Please check your inbox (the spam folder, too).<br/>Follow the instructions to reset your password.</p>
    </div>
    <div class="text-sm w-full flex flex-col align-center justify-center">
      <NuxtLink to='/login' class="text-braun">Go to the <span class="underline">login page</span></NuxtLink>
      <div class="my-4 w-[200px]" style="border-bottom: #0f172a solid 1px"></div>
      <NuxtLink to="/" class="text-braun">Go back to <span class="underline">home</span></NuxtLink>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>