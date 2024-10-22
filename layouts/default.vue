<script lang="ts" setup>
import {useUserStore} from "@/stores/User";

const userStore = useUserStore();
const name = ref('');
const surname = ref('');

const restoredSession = userStore.restoreSession()
if(restoredSession) {
  name.value = restoredSession.name;
  surname.value = restoredSession.surname;
}

const {currentUser} = storeToRefs(userStore);
const route = useRoute();

watch(currentUser, async (currentUser) => {
  if(currentUser.id){
    const data = userStore.getUser();
    name.value = data.name;
    surname.value = data.surname;
  } else {
    // MIDDLEWARE STUFF
    if(route.path === '/login/success') {
      await navigateTo('/');
    }
  }
}, {deep:true})

</script>

<template>
<header class="relative z-10">
  <nav class="fixed top-0 bg-menu/50 backdrop-blur-sm flex gap-4 align-center justify-evenly w-100 text-slate-950">
    <NuxtLink to="/"><Logo class="h-16"/></NuxtLink>
    <NuxtLink to="/who" class="pb-1">Who we are</NuxtLink>
    <div class="pb-1 relative show-menu">Constructors
      <div class="absolute text-sm w-[100px] menu">
        <NuxtLink to="/constructors/persona" class="p-2 hover rounded-t" style="border-bottom: #F8F2EF solid 1px">Persona</NuxtLink>
        <NuxtLink to="/constructors/company" class="p-2 hover rounded-b">Company</NuxtLink>
      </div>
    </div>
    <div class="pb-1 relative show-menu">Collectors
      <div class="absolute text-sm w-[100px] menu">
        <NuxtLink to="/collectors/persona" class="p-2 hover rounded-t" style="border-bottom: #F8F2EF solid 1px">Persona</NuxtLink>
        <NuxtLink to="/collectors/company" class="p-2 hover rounded-b">Company</NuxtLink>
      </div>
    </div>
    <NuxtLink to="/pricing" class="pb-1">Pricing</NuxtLink>
    <NuxtLink to="/guide" class="pb-1">Guide & Rules</NuxtLink>
    <NuxtLink to="/contacts" class="pb-1">Contacts</NuxtLink>
<!--    <SearchBar type="persona"/>-->
    <div v-if="!currentUser.id" class="flex align-center gap-2">
      <LinkWeb content="Login" color="grei" to="/login"/>
      <LinkWeb content="Sign up" color="grei" to="/"/>
    </div>
    <div v-else class="flex align-center gap-2">
      <LinkWeb :content="`${name} ${surname}`" color="grei" to="/personal-area/users">
        <User width="20px" height="20px"/>
      </LinkWeb>
      <ButtonWeb content="Logout" color="grei" :click=userStore.logout />
    </div>
  </nav>
</header>
  <main class="bg-web-back">
  <slot />
  </main>
  <footer class="h-[40vh] m-auto bg-web-back flex gap-12 px-12" style="border-top: #61524C solid 1px">
    <NuxtLink to="/" class="pt-12"><Logo class="h-16"/></NuxtLink>
    <div class="flex flex-col font-regular font-light pt-12">
      <NuxtLink to="/who" class="pb-3 pt-1">Who we are</NuxtLink>
      <NuxtLink to="/constructors/persona" class="pb-3">Constructors</NuxtLink>
      <NuxtLink to="/collectors/persona" class="pb-3">Collectors</NuxtLink>
      <NuxtLink to="/pricing" class="pb-3">Pricing</NuxtLink>
      <NuxtLink to="/guide" class="pb-3">Guide & Rules</NuxtLink>
      <NuxtLink to="/contacts" class="pb-3">Contacts</NuxtLink>
    </div>
  </footer>
</template>
<style lang="scss">
  .hover {
    background: #61524C;
    color: #F8F2EF;
  }
  .hover:hover {
    background: #D4712F;
  }
  .menu {
    display: none;
  }
  .show-menu:hover .menu {
    display: flex;
    flex-direction: column;
  }
</style>

