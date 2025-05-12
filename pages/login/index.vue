<script setup lang="ts">
  import {useUserStore} from "@/stores/User";

  const userStore = useUserStore();
  const username = ref('');
  const password = ref('');
  const closedBetaID = ref('');
  const {errorMessage} = storeToRefs(userStore);

  const disableButton = ref(false)

  async function login(username:string, password:string, closedBetaID:string) {
    disableButton.value = true;
    await userStore.login(username, password, closedBetaID);
    disableButton.value = false;
  }

</script>

<template>
  <section class="w-[90vw] m-auto h-screen flex flex-col align-center justify-center">
    <div>
      <H2 title-italic="Login" title-reg="" class="pt-8 pb-12" color-italic="slate-950" color-reg="slate-950"/>
    </div>
    <form class=" w-[80%] min-[500px]:w-[40%] flex flex-col justify-center align-center mb-4" @submit.prevent="login(username, password, closedBetaID)">
      <div class="flex flex-col gap-4 w-full">
        <div class="flex flex-col">
          <label for="username" class="text-slate-950 font-light pl-1">Username</label>
          <input @input="userStore.clearError" type="text" id="username" class="p-2 rounded bg-white" placeholder="Username" v-model="username"/>
        </div>
        <div class="flex flex-col">
          <label for="password" class="text-slate-950 font-light pl-1">Password</label>
          <input @input="userStore.clearError" type="password" id="password" class="p-2 rounded bg-white" placeholder="Password" v-model="password"/>
        </div>
        <div class="flex flex-col">
          <label for="closedBetaID" class="text-slate-950 font-light pl-1">Closed Beta ID</label>
          <input @input="userStore.clearError" type="text" id="closedBetaID" class="p-2 rounded bg-white" placeholder="Closed Beta ID" v-model="closedBetaID"/>
        </div>
      </div>
      <div class="py-8 w-full text-end">
        <button v-if="!disableButton" type="submit" class="bg-braun rounded text-lg text-white px-6 py-2 font-regular w-fit">Login</button>
        <button v-else type="button" class="rounded px-6 py-2 bg-gray-200" disabled>
          <v-progress-circular size="18" indeterminate="disable-shrink"></v-progress-circular>
        </button>
      </div>
    </form>
    <div class="px-8 py-4 mb-4 bg-red-500 rounded text-white" style="border: #fca5a5 solid 1px" v-if="errorMessage !== ''">
      {{errorMessage}}
    </div>
      <div class="text-sm w-full flex flex-col align-center justify-center">
        <NuxtLink to="/recovery/forgotten-password" class="text-braun underline">Hai dimenticato la password?</NuxtLink>
        <div class="my-4 w-[200px]" style="border-bottom: #0f172a solid 1px"></div>
        <p>Non hai un account? <NuxtLink to="/signup" class="text-braun underline">Iscriviti adesso!</NuxtLink></p>
      </div>
  </section>
</template>

<style scoped lang="scss">

</style>