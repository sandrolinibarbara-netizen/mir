<script setup lang="ts">

</script>

<template>
  <v-stepper editable :items="['Choose you subscription', 'Your data']" header="Quaso" bg-color="#F8F2EF" next-text="Next &rarr;" class="w-[70vw] m-auto py-24">
    <template v-slot:item.1>
      <div class="flex flex-col align-center justify-center gap-8">
        <H2 title-italic="Choose your" title-reg="subscription" class="pt-8 pb-12" color-italic="slate-950" color-reg="slate-950" :thin='true'/>
        <div class="flex align-center justify-center w-full gap-4">
          <button value="1">
            <SubPlan name="Visitor" :price=199 :checked=4 selectable/>
          </button>
          <button value="2">
            <SubPlan name="Instrument Maker" :price=299 :checked=8 selectable/>
          </button>
          <button value="3">
            <SubPlan name="Collector" :price=399 :checked=10 selectable/>
          </button>
        </div>
      </div>
    </template>
    <template v-slot:item.2>
      <p>Quaso</p>
    </template>
  </v-stepper>
</template>

<style scoped lang="scss">

</style>