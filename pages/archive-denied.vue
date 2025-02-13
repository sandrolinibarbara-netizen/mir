<script setup lang="ts">

</script>

<template>
  <div class="h-screen w-screen flex flex-col align-center justify-center bg-[url('/assets/images/2d5ca0c0467c033d141ad9d33b071e21.jpeg')] bg-cover">
    <div class="w-full h-full flex flex-col align-center justify-center gap-6" style="background: radial-gradient(#EFEFEF, #EFEFEFBF)">
      <Warning width="36px" height="36px"/>
      <div class="w-full text-center flex flex-col gap-4 align-center justify-center">
        <h3 class="text-2.5xl font-regular">It seems you don't have an active subscription<br/>
        or your free trial has ended.
        </h3>
        <div class="">
          <p>This area is reserved to logged, subscribed users.</p>
          <p>Check your subscription plan or sign up.</p>
        </div>
        <div class="flex gap-4 w-full justify-center mt-2">
          <ButtonCta to="/login" content="Login" color="braun" stay/>
          <ButtonCta to="/signup" content="Sign up" color="braun" stay/>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>