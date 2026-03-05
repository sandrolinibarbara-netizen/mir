<script setup lang="ts">
import {useUserStore} from "@/stores/User";

const userStore = useUserStore();
const email = ref('');

const {errorMessage} = storeToRefs(userStore);

const disableButton = ref(false)

async function recover(email:string) {
  disableButton.value = true;
  await userStore.resetPassword(email);
  disableButton.value = false;
  await navigateTo('/recovery/email-sent')
}

</script>

<template>
  <section class="w-[90vw] m-auto h-screen flex flex-col align-center justify-center">
    <div>
      <H2 title-italic="Password " title-reg="reset" class="pt-8 pb-12" color-italic="slate-950" color-reg="slate-950"/>
    </div>
    <form class=" w-[80%] min-[500px]:w-[40%] flex flex-col justify-center align-center mb-4" @submit.prevent="recover(email)">
      <div class="text-center mb-8">
        <p>To reset your password, write down the email address you signed up with.</p>
      </div>
      <div class="flex flex-col gap-4 w-full">
        <div class="flex flex-col">
          <label for="username" class="text-slate-950 font-light pl-1">Email</label>
          <input @input="userStore.clearError" type="text" id="email" class="p-2 rounded bg-white" placeholder="Email address" v-model="email"/>
        </div>
      </div>
      <div class="py-8 w-full text-end">
        <button v-if="!disableButton" type="submit" class="bg-braun rounded text-lg text-white px-6 py-2 font-regular w-fit">Send email</button>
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