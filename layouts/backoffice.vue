<script lang="ts" setup>
  import {useUserStore} from "@/stores/User";

  const userStore = useUserStore();

  const {currentUser} = storeToRefs(userStore)

</script>

<template>
  <div class="relative">
    <aside class="w-[20vw] h-screen bg-backoffice-menu fixed">
      <Logo class="mb-32"/>
      <div v-if="currentUser.role === 'Administrator'" class="flex flex-col">
        <MenuLink to="/" content="Tutorial" />
        <MenuLink to="/personal-area/users" content="Users" />
        <MenuLink to="/" content="Instrument requests" />
        <MenuLink to="/" content="Top instruments" />
      </div>
    </aside>
  </div>
  <section class="min-h-[100vh] w-[80vw] relative left-[19vw] bg-menu m-0">
    <div class="w-[90%] mx-auto">
      <slot/>
    </div>
  </section>

</template>

<style lang="scss">

</style>
