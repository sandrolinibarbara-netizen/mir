<script setup lang="ts">
import {useCollectorsStore} from "@/stores/Collectors";

type Type = {
  type: 'persona' | 'company'
}
const props = defineProps<Type>()
const collectorsStore = useCollectorsStore();
collectorsStore.fetchCollectors(props.type);
const {displayed, isLoading, min, max, types} = storeToRefs(collectorsStore)
const range = ref()
</script>

<template>
  <div v-if="isLoading === true" class="text-9xl h-screen text-braun flex align-center justify-center pt-32 font-regular">Loading...</div>
  <ListPage v-else title="Collectors" :data=displayed color="braun" :type-user="`${type}`" user="collectors">
    <div class="w-1/3 font-regular text-lg mt-8">
      <h4 class="text-slate-950 mr-20 pb-2" style="border-bottom: #0a0a0a solid 1px">Starts with</h4>
      <div class="flex flex-wrap gap-1 w-2/4 pt-2 text-slate-400">
        <button @click="collectorsStore.startsWith(String.fromCharCode(64+n), type)" v-for="n in 26" :key="n" class="-pb-1">
          {{String.fromCharCode(64+n)}}
        </button>
      </div>

      <div v-if="types.length > 0">
        <h4 class="text-slate-950 mr-20 pb-2 mt-8" style="border-bottom: #0a0a0a solid 1px">Instrument type</h4>
        <div class="flex flex-wrap gap-1 w-2/4 pt-4 text-slate-400">
          <button @click="collectorsStore.findType($event)" v-for="(instrument, index) in types" :key="index" class="pt-2 rounded px-2 py-1 bg-white" :value="`${instrument}`">
            {{instrument}}
          </button>
        </div>
      </div>

      <div v-if="min !== 0">
        <h4 class="text-slate-950 mr-20 pb-2 mt-8" style="border-bottom: #0a0a0a solid 1px">Instrument date</h4>
        <div class="flex flex-wrap gap-1 w-2/4 pt-4 text-slate-400">
          <input @mouseup="collectorsStore.maxRange(range)" class="w-[200px]" type="range" id="years" name="years" :min="`${min}`" :max="`${max}`" v-model="range"/>

          <div class="flex justify-between align-center w-[200px] text-slate-400">
            <p>{{min}}</p>
            <p class="text-sm">{{range}}</p>
            <p>{{max}}</p>
          </div>
        </div>
      </div>
    </div>
  </ListPage>
</template>

<style scoped lang="scss">

</style>