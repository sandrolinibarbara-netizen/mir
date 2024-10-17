<script setup lang="ts">
  const {data : types, status : typesPending} = useFetch('/api/instrumentTypes')
  const props = defineProps({
    min: Number,
    max: Number
  })
  const range = ref()
</script>

<template>
  <div class="w-1/3 font-regular text-lg mt-8">
    <h4 class="text-slate-950 mr-20 pb-2" style="border-bottom: #0a0a0a solid 1px">Starts with</h4>
    <div class="flex flex-wrap gap-1 w-2/4 pt-2 text-slate-400">
    <p v-for="n in 26" :key="n" class="-pb-1">
      {{String.fromCharCode(64+n)}}
    </p>
    </div>

    <h4 class="text-slate-950 mr-20 pb-2 mt-8" style="border-bottom: #0a0a0a solid 1px">Instrument type</h4>
    <div v-if="typesPending === 'pending'" class="flex flex-wrap gap-1 w-2/4 pt-4 text-slate-400">Loading...</div>
    <div v-else class="flex flex-wrap gap-1 w-2/4 pt-4 text-slate-400">
     <p v-for="(type, index) in types" :key="index" class="pt-2 rounded px-2 py-1 bg-white">
       {{type.name}}
     </p>
    </div>

    <h4 class="text-slate-950 mr-20 pb-2 mt-8" style="border-bottom: #0a0a0a solid 1px">Instrument date</h4>
    <div class="flex flex-wrap gap-1 w-2/4 pt-4 text-slate-400">
      <input class="w-[200px]" type="range" id="years" name="years" :min="`${min}`" :max="`${max}`" v-model="range"/>

      <div class="flex justify-between align-center w-[200px] text-slate-400">
        <p>{{min}}</p>
        <p class="text-sm">{{range}}</p>
        <p>{{max}}</p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>