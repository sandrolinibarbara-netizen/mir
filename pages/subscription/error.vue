<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

</script>

<template>
  <section class="w-screen h-screen flex align-center justify-center">
    <div class="flex flex-col text-center w-[90%] gap-6">
      <h2 class="text-9xl font-italic">Something went wrong...</h2>
      <div>
        <p class="text-lg">Your payment was successful, but something unexpected happened while updating your subscription.</p>
        <p>Please contact us at <strong>info@mirweb.it</strong> so we can fix the issue.</p>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>