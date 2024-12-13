<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})
const userStore = useUserStore();
const {currentUser, isLoading} = storeToRefs(userStore);
userStore.updateSub();
</script>

<template>
  <section class="w-screen h-screen flex align-center justify-center">
    <div v-if="isLoading === true">Processing your checkout...</div>
    <div v-else class="flex flex-col text-center w-[90%] gap-6">
      <h2 class="text-9xl font-italic">Congratulations!</h2>
      <div>
        <p class="text-lg">Your subscription plan has been purchased successfully.</p>
        <NuxtLink class="underline text-lg" :to="'/personal-area/profile/' + currentUser.id">You may now go to your <span class="underline">personal area</span> and start uploading your instruments.</NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>