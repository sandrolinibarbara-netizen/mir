<script setup lang="ts">
  import {useUserStore} from "@/stores/User";
  import Parse from "~/parseClient"

  const userStore = useUserStore();
  const username = ref('')
  const password = ref('')

  async function login(username, password) {
    await Parse.User.logIn(username, password);
    const user = Parse.User.current();
    userStore.login(user.id)
    console.log(user)
  }
</script>

<template>
  <section class="w-[90vw] m-auto pt-32 pb-16 flex flex-col justify-center align-center">
    <div>
      <H2 title-italic="Login" title-reg="" class="pt-8 pb-12" color-italic="slate-950" color-reg="slate-950"/>
    </div>
    <form class="w-[40%] flex flex-col justify-center align-center mb-4" @submit.prevent="login(username, password)">
      <div class="flex flex-col gap-4 w-full">
        <div class="flex flex-col">
          <label for="name-surname" class="text-slate-950 font-light pl-1">Username</label>
          <input type="text" id="name-surname" class="p-2 rounded bg-white" placeholder="Username" v-model="username"/>
        </div>
        <div class="flex flex-col">
          <label for="message" class="text-slate-950 font-light pl-1">Password</label>
          <input type="text" id="message" class="p-2 rounded bg-white" placeholder="Password" v-model="password"/>
        </div>
      </div>
      <div class="py-8 w-full text-end">
        <button type="submit" class="bg-braun rounded text-lg text-slate-50 px-6 py-2 font-regular w-fit`">Login</button>
      </div>
    </form>
      <div class="text-sm w-full flex flex-col align-center justify-center">
        <NuxtLink to="/" class="text-braun">Hai dimenticato la password?</NuxtLink>
        <div class="my-4 w-[200px]" style="border-bottom: #0f172a solid 1px"></div>
        <p>Non hai un account? <NuxtLink to="/" class="text-braun">Iscriviti adesso!</NuxtLink></p>
      </div>
  </section>
</template>

<style scoped lang="scss">

</style>