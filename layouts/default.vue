<script lang="ts" setup>
import {useUserStore} from "@/stores/User";

const userStore = useUserStore();
userStore.getSession()
const {currentUser, fullName, isLogged, isLoadingUser} = storeToRefs(userStore);
const route = useRoute();

const link = computed({
  get(){
    if (!currentUser.value.role) {
      return 'temporary/' + currentUser.value.id
    } else if (currentUser.value.role === 'Admin') {
      return 'users'
    } else {
      return 'profile/' + currentUser.value.id
    }
  },
  set(newValue) {
    return newValue
  }
})
const archiveLink = computed({
  get(){
    if (!currentUser.value.role) {
      return {
        conP: '/archive-denied',
        conC: '/archive-denied',
        colP: '/archive-denied',
        colC: '/archive-denied'
      }
    } else {
      return {
        conP: '/constructors/persona',
        conC: '/constructors/company',
        colP: '/collectors/persona',
        colC: '/collectors/company'
      }
    }
  },
  set(newValue) {
    return newValue
  }
})

watch(currentUser, async (currentUser) => {
  if(currentUser.id){
    userStore.getUserFullname();
  } else {
    if(route.path === '/login/success') {
      await navigateTo('/');
    }
  }
  if(currentUser.role) {
    archiveLink.value = {
      conP: '/constructors/persona',
      conC: '/constructors/company',
      colP: '/collectors/persona',
      colC: '/collectors/company'
    }
  }
  if(currentUser.role && currentUser.role !== 'Admin') {
    link.value = 'profile/' + currentUser.id
  }
}, {deep:true})

</script>

<template>
<!-- dal momento che Parse salva le informazioni dell'utente corrente nel localStorage, e che il localStorage non e' accessibile server-side,  -->
<!-- bisogna rendere il menu client-side only -->

  <header class="relative z-20">
  <nav class="text-regular fixed top-0 bg-menu/50 backdrop-blur-sm flex gap-4 align-center justify-evenly w-100 text-slate-950">
    <NuxtLink to="/"><Logo class="h-16"/></NuxtLink>
    <NuxtLink to="/who" class="pb-1 text-slate-950">Who we are</NuxtLink>
    <div :class="`pb-1 relative ${isLoadingUser ? '' : 'show-menu'}`">Constructors
      <div class="absolute text-sm w-[100px] menu">
        <NuxtLink :to="archiveLink.conP" class="p-2 hover rounded-t" style="border-bottom: #F8F2EF solid 1px">Persona</NuxtLink>
        <NuxtLink :to="archiveLink.conC" class="p-2 hover rounded-b">Company</NuxtLink>
      </div>
    </div>
    <div :class="`pb-1 relative ${isLoadingUser ? '' : 'show-menu'}`">Collectors
      <div class="absolute text-sm w-[100px] menu">
        <NuxtLink :to="archiveLink.colP" class="p-2 hover rounded-t" style="border-bottom: #F8F2EF solid 1px">Persona</NuxtLink>
        <NuxtLink :to="archiveLink.colC" class="p-2 hover rounded-b">Company</NuxtLink>
      </div>
    </div>
    <NuxtLink to="/pricing" class="pb-1 text-slate-950">Pricing</NuxtLink>
    <NuxtLink to="/guide" class="pb-1 text-slate-950">Guide & Rules</NuxtLink>
    <NuxtLink to="/contacts" class="pb-1 text-slate-950">Contacts</NuxtLink>
    <ClientOnly>
      <div v-if="isLoadingUser === true">
        <button type="button" class="rounded px-4 py-2 bg-gray-200" disabled>
          <v-progress-circular size="15" indeterminate="disable-shrink"></v-progress-circular>
        </button>
      </div>
      <div v-else>
        <div v-if="isLogged" class="flex align-center gap-2">
          <LinkWeb :content="`${fullName}`" color="grei" :to="`/personal-area/${link}`">
            <User width="20px" height="20px"/>
          </LinkWeb>
          <ButtonWeb content="Logout" color="grei" :click=userStore.logout />
        </div>
        <div v-else class="flex align-center gap-2">
          <LinkWeb content="Login" color="grei" to="/login"/>
          <LinkWeb content="Sign up" color="grei" to="/signup"/>
        </div>
      </div>
    </ClientOnly>
  </nav>
</header>
  <main class="bg-web-back">
  <slot />
  </main>
  <footer class="h-[40vh] m-auto bg-web-back flex gap-12 px-12" style="border-top: #61524C solid 1px">
    <NuxtLink to="/" class="pt-12"><Logo class="h-16"/></NuxtLink>
    <div class="flex flex-col font-regular font-light pt-12">
      <NuxtLink to="/who" class="pb-3 pt-1 text-braun">Who we are</NuxtLink>
      <NuxtLink to="/constructors/persona" class="pb-3 text-braun">Constructors</NuxtLink>
      <NuxtLink to="/collectors/persona" class="pb-3 text-braun">Collectors</NuxtLink>
      <NuxtLink to="/pricing" class="pb-3 text-braun">Pricing</NuxtLink>
      <NuxtLink to="/guide" class="pb-3 text-braun">Guide & Rules</NuxtLink>
      <NuxtLink to="/contacts" class="pb-3 text-braun">Contacts</NuxtLink>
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

