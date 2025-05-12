<script setup lang="ts">
  const userStore = useUserStore();
  const username = ref('');
  const password = ref('');
  const email = ref('');
  const closedBetaID = ref('');
  const privacy = ref(false);
  const disableButton = ref(false)
  const {errorMessage} = storeToRefs(userStore);

  async function signup(username:string, password:string, email:string, privacy:boolean, closedBetaID: string) {
    disableButton.value = true;
    await userStore.signup(username, password, email, privacy, closedBetaID)
    disableButton.value = false;
  }
</script>

<template>
  <section class="w-[80vw] h-screen m-auto flex flex-col align-center pt-32">
  <div class="w-[50%] text-center">
    <H2 title-italic="Sign" title-reg="up" class="pt-8 pb-12" color-italic="braun" color-reg="braun"/>
  </div>
  <form class="w-[50%]" @submit.prevent="signup(username, password, email, privacy, closedBetaID)">
    <div class="flex flex-col gap-4">
      <div class="flex flex-col">
        <label for="username" class="text-slate-950 font-light pl-1">Username</label>
        <input @input="userStore.clearError" type="text" id="username" class="p-2 rounded bg-white" placeholder="es: Violin123" v-model="username"/>
      </div>
      <div class="flex flex-col">
        <label for="email" class="text-slate-950 font-light pl-1">Email</label>
        <input @input="userStore.clearError" type="text" id="email" class="p-2 rounded bg-white" placeholder="es.: test@gmail.com" v-model="email"/>
      </div>
      <div class="flex flex-col">
        <label for="password" class="text-slate-950 font-light pl-1">Password</label>
        <input @input="userStore.clearError" type="password" id="password" class="p-2 rounded bg-white" v-model="password"/>
      </div>
      <div class="flex flex-col">
        <label for="closedBetaID" class="text-slate-950 font-light pl-1">Closed Beta ID</label>
        <input @input="userStore.clearError" type="text" id="closedBetaID" class="p-2 rounded bg-white" v-model="closedBetaID"/>
      </div>
      <div class="flex flex-col mt-4 px-2">
        <label class="text-sm flex align-center gap-2">
          <input @input="userStore.clearError" type="checkbox" v-model="privacy"/> I have read and agree to the privacy policy, terms of service and community guidelines.
        </label>
      </div>
    </div>
    <div class="py-8 w-full text-end">
      <ButtonCta v-if="!disableButton" content="Sign up" color="braun"/>
      <button v-else type="button" class="rounded px-6 py-2 bg-gray-200" disabled>
        <v-progress-circular size="18" indeterminate="disable-shrink"></v-progress-circular>
      </button>
    </div>
  </form>
    <div class="px-8 py-4 mb-4 bg-red-500 rounded text-white" style="border: #fca5a5 solid 1px" v-if="errorMessage !== ''">
      {{errorMessage}}
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>