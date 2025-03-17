<script lang="ts" setup>
</script>

<template>
  <header class="relative z-20 w-screen">
    <nav class="text-regular fixed top-0 bg-menu/50 w-full flex align-center justify-between blurred-menu">
      <NuxtLink to="/"><Logo class="h-16 w-[164px]"/></NuxtLink>
    </nav>
  </header>
  <main class="bg-web-back">
  <slot />
  </main>
  <footer class="footer min-[450px]:h-[40vh] m-auto bg-web-back w-full flex align-center flex-col min-[450px]:flex-row gap-4 px-12" style="border-top: #61524C solid 1px">
    <NuxtLink to="/" class="pt-12 w-[200px]"><Logo class="h-16"/></NuxtLink>
    <div class="footer-menu flex align-center flex-col font-regular font-light w-[calc(100%-200px)] pb-8 text-center">
      <NuxtLink to="/who" class="pb-3 pt-1 text-braun">Who we are</NuxtLink>
      <NuxtLink to="/makers" class="pb-3 text-braun">Makers</NuxtLink>
      <NuxtLink to="/collectors" class="pb-3 text-braun">Collectors</NuxtLink>
      <NuxtLink to="/pricing" class="pb-3 text-braun">Pricing</NuxtLink>
      <NuxtLink to="/guide" class="pb-3 text-braun">Terms & Conditions</NuxtLink>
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

