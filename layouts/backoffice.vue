<script lang="ts" setup>
  import {useUserStore} from "@/stores/User";
  import BackButton from "@/components/BackButton.vue";

  const userStore = useUserStore();

  const {currentUser} = storeToRefs(userStore)

  const colorMenu = computed(() => {
    if(currentUser.value.role === 'Admin') {
      return 'bg-backoffice-admin'
    } else if(currentUser.value.role === 'Constructor') {
      return 'bg-h-orange'
    } else if(currentUser.value.role === 'Collector') {
      return 'bg-braun'
    } else {
      return 'bg-visitor'
    }
  })

</script>

<template>
  <div class="relative">
    <aside :class="`w-[20vw] h-screen fixed ${colorMenu}`">
      <NuxtLink to="/">
        <Logo class="mb-32"/>
      </NuxtLink>
      <div v-if="currentUser.role === 'Admin'" class="flex flex-col">
        <MenuLinkBack to="/" content="Tutorial" :color=currentUser.role />
        <MenuLinkBack to="/personal-area/users" content="Users" :color=currentUser.role />
        <MenuLinkBack to="/personal-area/instruments-requests" content="Instrument requests" :color=currentUser.role />
        <MenuLinkBack to="/personal-area/top-instruments" content="Top instruments" :color=currentUser.role />
        <MenuLinkBack :onclick="userStore.logout" content="Logout" :color=currentUser.role />
      </div>
      <div v-else-if="currentUser.role === 'Constructor' || currentUser.role === 'Collector' || currentUser.role === 'Visitor'" class="flex flex-col">
        <MenuLinkBack to="/" content="Tutorial" :color=currentUser.role />
        <MenuLinkBack :to="`/personal-area/profile/${currentUser.id}`" content="Profile" :color=currentUser.role />
        <MenuLinkBack :onclick="userStore.logout" content="Logout" :color=currentUser.role />
      </div>

      <div class="w-full pl-1 mt-8">
        <BackButton to="/" content="Back to the website" :background="colorMenu"/>
      </div>
    </aside>
  </div>
  <section class="min-h-[100vh] w-[80vw] relative left-[20vw] bg-menu m-0">
    <div class="w-[90%] mx-auto">
      <slot/>
    </div>
  </section>

</template>

<style lang="scss">

</style>
