<script lang="ts" setup>
  import {useUserStore} from "@/stores/User";
  import BackButton from "@/components/BackButton.vue";

  const userStore = useUserStore();

  const {currentUser} = storeToRefs(userStore);
  const showMenu = ref(false);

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

</script>

<template>
  <header class="relative" style="z-index: 60">
    <nav :class="`fixed flex min-[1160px]:flex-col justify-between min-[1160px]:justify-start top-0 ${colorMenu} w-screen min-[1160px]:w-[20vw] min-[1160px]:h-screen`">
      <NuxtLink to="/">
        <LogoW class="h-16 w-[164px] logo-space"/>
      </NuxtLink>
      <aside v-if="(showMenu && windowWidth < 1160) || windowWidth >= 1160" :class="`menu-links p-4 fixed min-[1160px]:static rounded-b ${colorMenu} top-16 right-0 min-[1160px]:top-0`">
        <div v-if="currentUser.role === 'Admin'" class="flex flex-col w-[240px] min-[1160px]:w-auto">
          <MenuLinkBack to="/" content="Tutorial" :color=currentUser.role />
          <MenuLinkBack to="/personal-area/users" content="Users" :color=currentUser.role />
          <MenuLinkBack to="/personal-area/instruments-requests" content="Instrument requests" :color=currentUser.role />
          <MenuLinkBack to="/personal-area/top-instruments" content="Top instruments" :color=currentUser.role />
          <MenuLinkBack :onclick="userStore.logout" content="Logout" :color=currentUser.role />
        </div>
        <div v-else-if="currentUser.role === 'Constructor' || currentUser.role === 'Collector' || currentUser.role === 'Visitor'" class="flex flex-col">
          <MenuLinkBack to="/" content="Tutorial" :color=currentUser.role />
          <MenuLinkBack :to="`/personal-area/profile/${currentUser.id}`" content="Profile" :color=currentUser.role />
          <MenuLinkBack :onclick=userStore.logout content="Logout" :color=currentUser.role />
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
