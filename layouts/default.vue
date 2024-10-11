<script lang="ts" setup>

</script>

<template>
<header class="relative z-10">
  <nav class="fixed top-0 bg-menu/50 backdrop-blur-sm flex gap-4 align-center justify-evenly w-100 text-slate-950">
    <NuxtLink to="/"><Logo class="h-16"/></NuxtLink>
    <NuxtLink to="/who" class="pb-1">Who we are</NuxtLink>
    <NuxtLink to="/constructors" class="pb-1">Constructors</NuxtLink>
    <NuxtLink to="/collectionists" class="pb-1">Collectionists</NuxtLink>
    <NuxtLink to="/pricing" class="pb-1">Pricing</NuxtLink>
    <NuxtLink to="/guide" class="pb-1">Guide & Rules</NuxtLink>
    <NuxtLink to="/contacts" class="pb-1">Contacts</NuxtLink>
    <SearchBar/>
    <ButtonWeb content="Login" color="grei"/>
    <ButtonWeb content="Sign in" color="grei"/>
  </nav>
</header>
  <main class="bg-web-back">
  <slot />
  </main>
</template>
<style lang="scss">

</style>

