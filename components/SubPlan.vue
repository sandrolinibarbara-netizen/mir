<script setup lang="ts">
  const props = defineProps({
    name: String,
    price: Number,
    checked: Number
  })

  const color = computed(() => {
    if(props.name === 'Visitor') {
      return 'bg-visitor'
    } else if(props.name === 'Instrument Maker') {
      return 'bg-h-orange'
    } else {
      return 'bg-braun'
    }
  })

  const notChecked = computed(() => {
    if(props.checked) {
      return bulletPoints.length - props.checked
    } else {
      return bulletPoints.length
    }
  })

  const bulletPoints = [
    'Clarity of goals guides actions',
    'Organization optimizes resources',
    'Efficiency through clear task assignments',
    'Risk identification for proactive management',
    'Resource allocation reduces waste',
    'Coordination fosters teamwork',
    'Progress measurement allows for adjustments',
    'Flexibility to adapt to changes',
    'Motivation from clear direction',
    'Increased likelihood of success'
  ]
</script>

<template>
  <div class="rounded w-1/3 bg-white" style="border: #61524C solid 1px">
    <div :class="`${color} rounded-t p-4`">
      <h4 class="text-0.5xl text-menu font-italic">{{name}}</h4>
    </div>
      <h5 class="text-braun font-regular p-4" style="border-bottom: #61524C solid 1px"><span class="text-0.5xl">€ {{price}},00 </span><span class="text-md">/ MONTH</span></h5>
    <div class="p-6">
      <ul class="py-6">
        <li v-for="n in props.checked" :key="n" class="text-sm text-slate-950 flex gap-2 align-items">
          <Check width="24px" height="24px" class="pb-1"/>
          {{bulletPoints[n-1]}}
        </li>
        <li v-for="n in notChecked" :key="n" class="text-inactive text-sm line-through flex gap-2 align-items">
          <Minus width="24px" height="24px" class="pb-1"/>
          {{bulletPoints[props.checked + n -1]}}
        </li>
      </ul>
      <div class="text-end w-full">
        <NuxtLink to="/"><button class="text-braun rounded px-4 py-2" style="border: #61524C solid 1px">BUY &rarr;</button></NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>