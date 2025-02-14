<script setup lang="ts">
  const subPlans = {
      'visitor': 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ' +
                  'Proin id metus pulvinar tellus condimentum tincidunt. ' +
                  'In egestas eros non velit bibendum condimentum. ' +
                  'Aenean accumsan nisl sed elit maximus varius. ' +
                  'Pellentesque consequat, ipsum nec auctor maximus, mauris mi semper tellus, ' +
                  'ut ultricies velit nisi ut tortor. Vivamus fermentum congue ligula et viverra. ' +
                  'Phasellus nec consequat dui. Donec volutpat est et pellentesque sagittis. ' +
                  'Integer elementum, nunc nec rutrum dictum, lectus nisi ultrices quam, convallis congue massa dolor vitae magna. ' +
                  'Interdum et malesuada fames ac ante ipsum primis in faucibus.',
      'instrumentMaker': 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ' +
                          'Proin id metus pulvinar tellus condimentum tincidunt. ' +
                          'In egestas eros non velit bibendum condimentum. ' +
                          'Aenean accumsan nisl sed elit maximus varius. ' +
                          'Pellentesque consequat, ipsum nec auctor maximus, mauris mi semper tellus, ' +
                          'ut ultricies velit nisi ut tortor. Vivamus fermentum congue ligula et viverra. ' +
                          'Phasellus nec consequat dui. Donec volutpat est et pellentesque sagittis. ' +
                          'Integer elementum, nunc nec rutrum dictum, lectus nisi ultrices quam, convallis congue massa dolor vitae magna. ' +
                          'Interdum et malesuada fames ac ante ipsum primis in faucibus.',
      'collector': 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ' +
                    'Proin id metus pulvinar tellus condimentum tincidunt. ' +
                    'In egestas eros non velit bibendum condimentum. ' +
                    'Aenean accumsan nisl sed elit maximus varius. ' +
                    'Pellentesque consequat, ipsum nec auctor maximus, mauris mi semper tellus, ' +
                    'ut ultricies velit nisi ut tortor. Vivamus fermentum congue ligula et viverra. ' +
                    'Phasellus nec consequat dui. Donec volutpat est et pellentesque sagittis. ' +
                    'Integer elementum, nunc nec rutrum dictum, lectus nisi ultrices quam, convallis congue massa dolor vitae magna. ' +
                    'Interdum et malesuada fames ac ante ipsum primis in faucibus.',
    }

</script>

<template>
  <section class="bg-web-back pb-16 pt-16">
    <div class="w-[90vw] m-auto align-center justify-center pt-12">
      <PricingDescription title="Visitor" :description="`${subPlans.visitor}`"/>
      <PricingDescription title="Instrument Maker" :description="`${subPlans.instrumentMaker}`"/>
      <PricingDescription title="Collector" :description="`${subPlans.collector}`"/>
    </div>
    <div class="w-[80vw] m-auto align-center justify-center">
      <div class="flex flex-wrap w-full gap-4 pt-16">
        <SubPlan name="Visitor" :price=20 :checked=4 :month="true"/>
        <SubPlan name="Instrument Maker" :price=120 :checked=8 />
        <SubPlan name="Collector" :price=120 :checked=10 />
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>