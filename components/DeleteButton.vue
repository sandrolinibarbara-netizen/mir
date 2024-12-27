<script setup lang="ts">
type PwReset = {
  email: string
}
const props = defineProps<PwReset>();
const userStore = useUserStore();
const showModal = ref(false);

const isDeletingAccount = ref(false);
function deleteAccount() {
  isDeletingAccount.value = true;
  userStore.destroyUser(1);
}
</script>

<template>
  <button @click="showModal = true" :disabled="isDeletingAccount" :class="`rounded px-2 py-1 min-[460px]:whitespace-nowrap ${isDeletingAccount ? 'text-red-600 bg-red-200 font-semibold' : 'text-white bg-red-600'}`">{{ isDeletingAccount ? 'Deleting...' : 'Delete account' }}</button>

  <div id="modal-request" :class="`${showModal ? '' : 'hidden'} w-full h-full flex flex-col align-center justify-center fixed top-0 left-0 bg-slate-800/50`">
    <div class="rounded bg-white shadow-lg p-8 w-[600px] flex flex-col align-center justify-center">
        <h5 class="mb-2 text-lg">Are you sure to delete your account?</h5>
        <p class="mb-6">This operation cannot be reverted.</p>
      <div v-if="isDeletingAccount" class="flex align-center justify-center gap-2 w-full">
          <v-progress-circular size="18" indeterminate="disable-shrink"></v-progress-circular>
      </div>
        <div v-else class="flex align-center justify-center gap-2 w-full">
          <button class="px-2 py-1 bg-sky-600 rounded text-white" @click="deleteAccount" >Yes</button>
          <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="showModal = false">No</button>
        </div>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>