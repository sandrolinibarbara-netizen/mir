<script setup lang="ts">
type PwReset = {
  email: string
}
const props = defineProps<PwReset>();
const userStore = useUserStore();

const resetPwSent = ref(false);
function resetPassword() {
  resetPwSent.value = true;
  console.log(resetPwSent);
  userStore.resetPassword(props.email);
}
</script>

<template>
  <button @click="resetPassword" :disabled="resetPwSent" :class="`rounded px-2 py-1 min-[460px]:whitespace-nowrap ${resetPwSent ? 'text-sky-600 bg-sky-200 font-semibold' : 'text-white bg-sky-600'}`">{{resetPwSent ? 'Email sent!' : 'Change password'}}</button>
</template>

<style scoped lang="scss">

</style>