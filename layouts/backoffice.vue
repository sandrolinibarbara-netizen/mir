<script lang="ts" setup>
  import {useUserStore} from "@/stores/User";
  import BackButton from "@/components/BackButton.vue";

  const userStore = useUserStore();

  const {currentUser} = storeToRefs(userStore);
  const showMenu = ref(false);
  const showModal = ref(false);
  const isLoggingOut = ref(false);

  const colorMenu = computed(() => {
    if(currentUser.value.role === 'Admin') {
      return 'bg-backoffice-admin'
    } else {
      return 'bg-braun'
    }
  })

  const windowWidth = ref(window?.innerWidth);
  onMounted(() => {
    window.addEventListener('resize', () => {
      windowWidth.value = window.innerWidth;
    });
  });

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


  <header class="relative" style="z-index: 60">
    <nav :class="`fixed flex min-[1160px]:flex-col justify-between min-[1160px]:justify-start top-0 ${colorMenu} w-screen min-[1160px]:w-[20vw] min-[1160px]:h-screen`">
      <NuxtLink to="/">
        <LogoW class="h-16 w-[164px] logo-space"/>
      </NuxtLink>
      <aside v-if="(showMenu && windowWidth < 1160) || windowWidth >= 1160" :class="`menu-links p-4 fixed min-[1160px]:static rounded-b ${colorMenu} top-16 right-0 min-[1160px]:top-0`">
        <div v-if="currentUser.role === 'Admin'" class="flex flex-col w-[240px] min-[1160px]:w-auto">
          <MenuLinkBack to="/personal-area/tutorial" content="Tutorial" :color=currentUser.role />
          <MenuLinkBack to="/personal-area/users" content="Users" :color=currentUser.role />
          <MenuLinkBack to="/personal-area/instruments-requests" content="Instrument requests" :color=currentUser.role />
          <MenuLinkBack to="/personal-area/top-instruments" content="Top instruments" :color=currentUser.role />
          <MenuLinkBack :onclick="() => showModal = true" content="Logout" :color=currentUser.role />
        </div>
        <div v-else-if="currentUser.role === 'Constructor' || currentUser.role === 'Collector' || currentUser.role === 'Visitor'" class="flex flex-col">
          <MenuLinkBack to="/personal-area/tutorial" content="Tutorial" :color=currentUser.role />
          <MenuLinkBack :to="`/personal-area/profile/${currentUser.id}`" content="Profile" :color=currentUser.role />
          <MenuLinkBack :onclick="() => showModal = true" content="Logout" :color=currentUser.role />
        </div>

        <div class="w-full pl-1 mt-8">
          <BackButton to="/" content="Back to the website" :background="colorMenu"/>
        </div>
      </aside>
      <button @click="showMenu = !showMenu">
        <Hamburger class="mr-4 min-[1160px]:hidden text-white" width="32px" height="32px"/>
      </button>
    </nav>
  </header>
  <section class="menu-space mt-16 min-h-[100vh] w-full min-[1160px]:w-[80vw] relative min-[1160px]:left-[20vw] bg-menu m-0">
    <div class="w-[90%] mx-auto">
      <slot/>
    </div>
  </section>

</template>

<style lang="scss">
  @media all and (min-width:1160px) {
    .menu-space {
      margin-top: 0 !important;
    }
  }

  @media all and (min-width:1160px) {
    .logo-space {
      margin-bottom: 8rem;
      margin-top: 1rem !important;
    }
  }
</style>
