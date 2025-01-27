<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})
</script>

<template>
  <section class="w-screen h-screen flex align-center justify-center">
    <div class="flex flex-col text-center w-[90%] gap-6">
      <h2 class="text-9xl font-italic">Congratulations!</h2>
      <div>
        <p class="text-lg">Your subscription request has been forwarded successfully.</p>
        <p class="text-lg">You will receive an email when your request evaluation process will be completed.</p>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>