<script setup lang="ts">

</script>

<template>
  <section class="bg-web-back pb-16 pt-16">
    <div class="w-[90vw] m-auto align-center justify-center pt-12">
      <PricingDescription type="visitor"/>
      <PricingDescription type="instrument maker"/>
      <PricingDescription type="collector"/>
    </div>
    <div class="w-[80vw] m-auto align-center justify-center">
      <div class="flex flex-wrap w-full gap-4 pt-16">
        <SubPlan name="Visitor" :price=20 :checked=2 :month="true"/>
        <SubPlan name="Instrument Maker" :price=120 :checked=4 />
        <SubPlan name="Collector" :price=120 :checked=4 />
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>