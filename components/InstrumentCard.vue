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
instrumentMap.delete('size');
instrumentMap.delete('year');
instrumentMap.delete('className');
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

console.log(instrumentMap)

</script>

<template>
  <div :class="`${width} font-regular`">
    <H3 :title-italic="`${instrument.name}`" :title-reg="`${instrument.year}`" class="pt-2 pb-4" :color-italic="`${color}`" :color-reg="`${color}`"/>
      <p class="w-full border-slate-950 row-fontSize py-2 flex min-[480px]:flex-row flex-col" style="border-bottom-width: 1px">
        <span class="inline-block min-w-[72px] pb-1 info-padding">Info</span>
        <span id='bio' class="min-[480px]:ml-4 inline-block text-justify">{{!instrument.description || instrument.description === '' ? '-' : instrument.description}}</span>
      </p>
    <p v-if="instrument.size" class="w-full border-slate-950 row-fontSize py-2 flex full-row" style="border-bottom-width: 1px">
      <span class="inline-block w-[112px] min-[480px]:w-[72px]">Size</span>
      <span class="inline-block ml-4">{{props.instrument.size.width + ' x ' + props.instrument.size.height + ' x ' + props.instrument.size.depth}}</span>
    </p>
      <div class="flex flex-wrap">
        <p class="w-full min-[480px]:w-[50%] border-slate-950 row-fontSize py-2 half-row" style="border-bottom-width: 1px">
          <span class="inline-block w-[112px] min-[480px]:w-[72px]">Year</span>
          <span class="ml-4 inline-block">{{instrument.year}}</span>
        </p>
        <p  v-for="(key, i) in instrumentMap" :key="key[0]" :class="`${i === instrumentMap.size - 1 && instrumentMap.size%2 === 0 ? 'w-full' : 'w-full min-[480px]:w-[50%]'} border-slate-950 row-fontSize py-2 flex half-row`" style="border-bottom-width: 1px">
          <span :class="`inline-block w-[112px] min-[480px]:w-[72px] ${i%2 !== 0 ? '' : 'min-[480px]:ml-4 '}`">{{propertyName(key[0], '_')}}</span>
          <span class="inline-block ml-4">{{key[1]}}</span>
        </p>
      </div>
  </div>
</template>

<style scoped lang="scss">
    .row-fontSize {
      font-size: 14px;
      line-height: 1.25;
    }
  @media all and (min-width:480px) {
    .info-padding {
      padding-bottom: 0
    }
    .row-fontSize {
      font-size: 11px;
      line-height: 1.25;
    }
  }
</style>