<script setup lang="ts">
import {dbColumnFormat} from "@/composables/stringModders";

type Instrument = {
  width: string,
  owner: string | undefined,
  type: string | undefined,
  instrument: any,
  color?: 'braun' | 'h-orange' | 'slate-950'
}

const props = defineProps<Instrument>();

const instrumentMap = new Map(Object.entries(props.instrument));

instrumentMap.delete('name');
instrumentMap.delete('ACL');
instrumentMap.delete('info');
if(instrumentMap.has('year')) {
  instrumentMap.delete('year')
}
if(instrumentMap.has('yearOfConstruction')) {
  instrumentMap.delete('yearOfConstruction')
}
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
instrumentMap.delete('deletionRequest');
instrumentMap.delete('deletionMessage');

</script>

<template>
  <div :class="`${width} font-regular`">
    <H3 :title-italic="`${instrument.name}`" :title-reg="`${instrument.year ?? instrument.yearOfConstruction}`" class="pt-2 pb-4" :color-italic="`${color}`" :color-reg="`${color}`"/>
      <p class="w-full border-slate-950 row-fontSize py-2 flex min-[480px]:flex-row flex-col" style="border-bottom-width: 1px">
        <span class="inline-block min-w-[72px] pb-1 info-padding">Info</span>
        <span id='bio' class="min-[480px]:ml-4 inline-block text-justify">{{!instrument.info || instrument.info === '' ? '-' : instrument.info}}</span>
      </p>
      <div class="flex flex-wrap">
        <p  v-for="(key, i) in instrumentMap" :key="key[0]" :class="`w-full ${i === instrumentMap.size - 1 && instrumentMap.size % 2 !== 0 ? 'min-[480px]:w-full' : 'min-[480px]:w-[50%]'} border-slate-950 row-fontSize py-2 flex half-row`" style="border-bottom-width: 1px">
          <span :class="`inline-block w-[136px] min-[480px]:w-[120px] ${i%2 === 0 ? '' : 'min-[480px]:ml-4 '}`">{{dbColumnFormat(key[0])}}</span>
          <span class="inline-block ml-4">{{ key[1] !== 0 ? key[1] : '-' }}
            <span v-if="
             key[1] !== 0 && (((type === 'Violin' || type === 'Viola' || type === 'Cello' || type === 'Double Bass')
              && (key[0] !== 'model' && key[0] !== 'wood' && key[0] !== 'varnish' && key[0] !== 'sound'))
              || (type === 'Bow' && (key[0] === 'stickLength' || key[0] === 'diameterIvory' || key[0] === 'diameterEyes')))
            "> mm</span>
          </span>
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