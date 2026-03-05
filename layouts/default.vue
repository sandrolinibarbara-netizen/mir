<script lang="ts" setup>
import {useUserStore} from "@/stores/User";
import MenuLinkFront from "@/components/MenuLinkFront.vue";
import checkTemp from "@/composables/checkDate";

useHead({
  script: [
    {
      src: 'https://cdn.iubenda.com/iubenda.js',
      async: true,
      type: 'text/javascript',
    },
    {
      src: 'https://cdn.iubenda.com/iubenda.js',
      async: true,
      type: 'text/javascript',
    },
    {
      src: 'https://embeds.iubenda.com/widgets/1ffdd3a0-f6be-4cd8-bbb9-6b06c44283ce.js',
      async: true,
      type: 'text/javascript',
    }
  ],
})

const userStore = useUserStore();
const {currentUser, fullName, isLogged} = storeToRefs(userStore);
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
});
const archiveLink = computed({
  get(){
    if (!currentUser.value.role && !checkTemp(currentUser.value.createdAt)) {
      return {
        cons: '/archive-denied',
        cols: '/archive-denied',
      }
    } else {
      return {
        cons: '/makers',
        cols: '/collectors',
      }
    }
  },
  set(newValue) {
    return newValue
  }
});
const showMenu = ref(false);
const showModal = ref(false);
const isLoggingOut = ref(false)

const windowWidth = ref(window?.innerWidth);
onMounted(() => {
  window.addEventListener('resize', () => {
    windowWidth.value = window.innerWidth;
  });
});

watch(() => route.fullPath, () => {
  showMenu.value = false
})

watch(currentUser, async (currentUser) => {
  console.log('watch');
  console.log(currentUser.role);
  if(currentUser.id && route.path === '/login/success') {
      console.log('login');

      await navigateTo('/');
    }

  if(currentUser.role) {
    console.log('accessList');

    archiveLink.value = {
      cons: '/makers',
      cols: '/collectors',
    }
  }

  if(currentUser.role && currentUser.role !== 'Admin') {
    console.log('noTemp');

    link.value = 'profile/' + currentUser.id
  }
}, {deep: true})

async function logout() {
  isLoggingOut.value = true;
  try {
    await userStore.logout();
  } finally {
    isLoggingOut.value = false;
    showModal.value = false;
  }
}

</script>

<template>
  <div id="modal-request" :class="`${showModal ? '' : 'hidden'} w-full h-full flex flex-col align-center justify-center fixed top-0 left-0 bg-slate-800/50`" style="z-index:90">
    <div class="rounded bg-white shadow-lg p-8 w-[600px] flex flex-col align-center justify-center">
      <h5 class="mb-2 text-lg">Are you sure to logout?</h5>
      <p class="mb-6">If that's the case, see you soon!</p>
      <div v-if="isLoggingOut" class="flex align-center justify-center gap-2 w-full">
        <v-progress-circular size="18" indeterminate="disable-shrink"></v-progress-circular>
      </div>
      <div v-else class="flex align-center justify-center gap-2 w-full">
        <button class="px-2 py-1 bg-sky-600 rounded text-white" @click="logout" >Yes</button>
        <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="showModal = false">No</button>
      </div>
    </div>
  </div>

  <header class="relative z-20 w-screen">
  <nav class="text-regular fixed top-0 bg-menu/50 w-full flex align-center justify-between blurred-menu">
    <NuxtLink to="/"><Logo class="h-16 w-[164px]"/></NuxtLink>
    <ClientOnly>
      <div v-if="(showMenu && windowWidth < 940) || windowWidth >= 940" class="mr-4 rounded-b p-4 min-[940px]:p-0 flex flex-col-reverse min-[940px]:flex-row fixed min-[940px]:static align-center justify-between min-[940px]:w-[calc(100%-180px)] text-slate-950 top-16 right-0 min-[940px]:top-0 bg-menu/50 backdrop-blur-sm min-[940px]:bg-transparent min-[940px]:backdrop-blur-none">
        <div class="flex flex-col min-[940px]:flex-row justify-evenly gap-4 min-[940px]:w-[calc(100%-200px)]">
          <MenuLinkFront content="Who we are" to="/who"/>
          <MenuLinkFront content="Makers" :to="archiveLink.cons"/>
          <MenuLinkFront content="Collectors" :to="archiveLink.cols"/>
          <MenuLinkFront content="Pricing" to="/pricing"/>
          <MenuLinkFront content="Terms & Conditions" to="/guide"/>
          <MenuLinkFront content="Contacts" to="/contacts"/>
        </div>
        <div v-if="isLogged" class="user flex align-center gap-2 mb-4 ml-4">
          <LinkWeb :content="`${fullName}`" color="grei" :to="`/personal-area/${link}`">
            <User width="20px" height="20px"/>
          </LinkWeb>
          <ButtonWeb content="Logout" color="grei" :click="() => showModal = true" />
        </div>
        <div v-else class="no-user mb-3 flex align-center gap-2">
          <LinkWeb content="Login" color="grei" to="/login"/>
          <LinkWeb content="Sign up" color="grei" to="/signup"/>
        </div>
      </div>
    </ClientOnly>
    <button @click="showMenu = !showMenu">
      <Hamburger class="mr-4 min-[940px]:hidden" width="32px" height="32px"/>
    </button>
  </nav>
</header>
  <main class="bg-web-back">
  <slot />
  </main>
  <footer class="footer min-[450px]:h-[40vh] m-auto bg-web-back w-full flex align-center flex-col gap-4 px-12" style="border-top: #61524C solid 1px">

    <div class="w-full flex min-[450px]:flex-row flex-col gap-4">
        <NuxtLink to="/" class="pt-12 w-[200px]"><Logo class="h-16"/></NuxtLink>
        <div class="footer-menu flex align-center flex-col font-regular font-light w-[calc(100%-200px)] pb-8 text-center">
          <NuxtLink to="/who" class="pb-3 pt-1 text-braun">Who we are</NuxtLink>
          <NuxtLink to="/makers" class="pb-3 text-braun">Makers</NuxtLink>
          <NuxtLink to="/collectors" class="pb-3 text-braun">Collectors</NuxtLink>
          <NuxtLink to="/pricing" class="pb-3 text-braun">Pricing</NuxtLink>
          <NuxtLink to="/guide" class="pb-3 text-braun">Terms & Conditions</NuxtLink>
          <NuxtLink to="/contacts" class="pb-3 text-braun">Contacts</NuxtLink>
        </div>
    </div>
    <div class="w-full text-center mt-[-20px]">
      <a href="https://www.iubenda.com/privacy-policy/23743347" class="iubenda-white iubenda-noiframe iubenda-embed" title="Privacy Policy ">Privacy Policy</a>
      <a href="https://www.iubenda.com/privacy-policy/23743347/cookie-policy" class="iubenda-white iubenda-noiframe iubenda-embed" title="Cookie Policy ">Cookie Policy</a>
    </div>
  </footer>
</template>
<style lang="scss">
  body {
    background-color: #f8f2ef;
  }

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

  .blurred-menu:before {
    backdrop-filter: blur(4px);
    content: "";
    display: block;
    height: 100%;
    width: 100%;
    position: absolute;
    left: 0;
    top: 0;
    z-index: -1;
  }

  img {
    pointer-events: none;
  }

  //@media all and (min-width: 1200px){
  //  .menu-links {
  //    margin-right: 3rem !important;
  //    margin-left: 3rem !important;
  //
  //  }
  //}

  @media all and (min-width: 940px){
    .user {
      margin-bottom: 0 !important
    }

    .no-user {
      margin-bottom: 0 !important;
    }
  }

  @media all and (min-width: 450px){
    .footer-menu {
      padding-top: 3rem;
      padding-bottom: 0;
      align-items: start !important;
    }

    .footer {
      align-items: flex-start !important;
      gap: 3rem;
    }
  }
</style>
