<script lang="ts" setup>
  import {useUserStore} from "@/stores/User";

  const userStore = useUserStore();

  const {currentUser} = storeToRefs(userStore)

</script>

<template>
  <section class="h-screen bg-menu flex m-0">
    <aside class="w-[20vw] h-full bg-grei">
      <Logo class="mb-32"/>
      <div v-if="currentUser.role === 'Administrator'" class="flex flex-col">
        <MenuLink to="/" content="Tutorial" />
        <MenuLink to="/personal-area/users" content="Users" />
        <MenuLink to="/" content="Instrument requests" />
        <MenuLink to="/" content="Top instruments" />
      </div>
    </aside>
    <slot/>
  </section>

</template>

<style lang="scss">

</style>
