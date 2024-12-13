<script setup lang="ts">
type Instrument = {
  width: string,
  owner: string | undefined,
  type: string | undefined,
  instrument: any,
  color?: 'braun' | 'h-orange'
}

const props = defineProps<Instrument>();

const instrumentMap = new Map(Object.entries(props.instrument));
if(props.instrument.size) {
  instrumentMap.set('size', props.instrument.size.width + ' x ' + props.instrument.size.height + ' x ' + props.instrument.size.depth)
}
// DA CANCELLARE
if(props.instrument.type.name !== 'Violin') {
  instrumentMap.delete('size');
  instrumentMap.delete('top_width');
  instrumentMap.delete('central_width');
  instrumentMap.delete('bottom_width');
}
instrumentMap.delete('name');
instrumentMap.delete('className');
instrumentMap.delete('yearOfConstruction');
instrumentMap.delete('createdAt');
instrumentMap.delete('updatedAt');
instrumentMap.delete('type');
instrumentMap.delete('owner');
instrumentMap.delete('media');
instrumentMap.delete('objectId');
instrumentMap.delete('process');
instrumentMap.delete('previewImage');
instrumentMap.delete('status');
instrumentMap.delete('description');
instrumentMap.delete('topInstrument');
instrumentMap.delete('pics');
</script>

<template>
  <div :class="`${width}`">
    <H3 :title-italic="`${instrument.name}`" :title-reg="`${instrument.yearOfConstruction}`" class="pt-2 pb-4" :color-italic="`${color}`" :color-reg="`${color}`"/>
      <p class="w-full border-slate-950 text-xs py-2 flex" style="border-bottom-width: 1px">
        <span class="inline-block min-w-[72px]">Owner</span>
        <span class="ml-4 inline-block">{{instrument.owner}}</span>
      </p>
      <p class="w-full border-slate-950 text-xs py-2 flex" style="border-bottom-width: 1px">
        <span class="inline-block min-w-[72px]">Info</span>
        <span class="ml-4 inline-block text-justify">{{!instrument.description || instrument.description === '' ? '-' : instrument.description}}</span>
      </p>
      <div class="flex flex-wrap">
          <p class="w-[50%] border-slate-950 text-xs py-2 flex" style="border-bottom-width: 1px">
            <span class="inline-block min-w-[72px]">Name</span>
            <span class="ml-4 inline-block">{{instrument.name}}</span>
          </p>
        <p class="w-[50%] border-slate-950 text-xs py-2" style="border-bottom-width: 1px">
          <span class="ml-4 inline-block w-[72px]">Year</span>
          <span class="ml-4 inline-block">{{instrument.yearOfConstruction}}</span>
        </p>
        <p  v-for="(key, i) in instrumentMap" :key="key[0]" :class="`${key[0] === 'size' ? 'w-full' : 'w-[50%]'} border-slate-950 text-xs py-2 flex`" style="border-bottom-width: 1px">
          <span :class="`inline-block min-w-[72px] ${i === 0 || i%2 === 0 ? '' : 'ml-4'}`">{{propertyName(key[0], '_')}}</span>
          <span class="inline-block ml-4">{{key[1]}}</span>
        </p>
      </div>
  </div>
</template>

<style scoped lang="scss">

</style>