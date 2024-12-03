<script setup lang="ts">
type Instrument = {
  width: string,
  owner?: string,
  type?: string,
  name?: string,
  yearOfConstruction?: number,
  bottom?: string,
  strips?: string,
  board?: string,
  measurements?: string,
  topWidth?: string,
  centralWidth?: string,
  bottomWidth?: string,
  tag?: string,
  fork?: string,
  bridge?: string,
  varnish?: string,
  paletta?: string,
  manico?: string,
  mech?: string,
  binding?: string,
  battipenna?: string,
  cordiera?: string,
  corde?: string,
  pickUp?: string,
  tastiera?: string,
  description?: string,
  color?: 'braun' | 'h-orange'
}

const props = defineProps<Instrument>()
</script>

<template>
  <div :class="`w-[${width}]`">
    <H3 :title-italic="`${name}`" :title-reg="`${yearOfConstruction}`" class="pt-2 pb-4" :color-italic="`${color}`" :color-reg="`${color}`"/>
    <div class="flex gap-6 text-xs border-slate-950 py-2 w-full" style="border-bottom-width: 1px">
      <p class="w-[5%]">Owner</p>
      <p class="w-[95%] text-justify">
        {{owner}}
      </p>
    </div>
    <div class="flex gap-6 text-xs border-slate-950 py-2 w-full" style="border-bottom-width: 1px">
      <p class="w-[5%]">Bio</p>
      <p class="w-[95%] text-justify">
        {{description}}
      </p>
    </div>
    <table class="text-xs w-full">
      <tbody v-if="type === 'Violin'">
        <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
          <td class="w-[72px]">Name</td>
          <td class="w-[72px]">{{name}}</td>
          <td class="w-[104px]">Top width</td>
          <td>{{topWidth ?? '-'}}</td>
        </tr>
        <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
          <td class="w-[72px]">Year</td>
          <td class="w-[72px]">{{yearOfConstruction}}</td>
          <td class="w-[104px]">Central width</td>
          <td>{{centralWidth ?? '-'}}</td>
        </tr>
        <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
          <td class="w-[72px]">Varnish</td>
          <td class="w-[72px]">{{varnish ?? '-'}}</td>
          <td class="w-[104px]">Bottom width</td>
          <td>{{bottomWidth ?? '-'}}</td>
        </tr>
        <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
          <td class="w-[72px]">Board</td>
          <td class="w-[72px]">{{board ?? '-'}}</td>
          <td class="w-[104px]">Tag</td>
          <td>{{tag ?? '-'}}</td>
        </tr>
        <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
          <td class="w-[72px]">Bottom</td>
          <td class="w-[72px]">{{bottom ?? '-'}}</td>
          <td class="w-[104px]">Fork</td>
          <td>{{fork ?? '-'}}</td>
        </tr>
        <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
          <td class="w-[72px]">Strips</td>
          <td class="w-[72px]">{{strips ?? '-'}}</td>
          <td class="w-[104px]">Bridge</td>
          <td>{{bridge ?? '-'}}</td>
        </tr>
        <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
          <td class="w-[72px]">Size</td>
          <td>{{measurements ?? '-'}}</td>
        </tr>
      </tbody>
      <tbody v-if="type === 'Electric Guitar'">
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Name</td>
        <td class="w-[72px]">{{name}}</td>
        <td class="w-[104px]">Paletta</td>
        <td>{{paletta ?? '-'}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Year</td>
        <td class="w-[72px]">{{yearOfConstruction}}</td>
        <td class="w-[104px]">Manico</td>
        <td>{{manico ?? '-'}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Varnish</td>
        <td class="w-[72px]">{{varnish ?? '-'}}</td>
        <td class="w-[104px]">Mechanics</td>
        <td>{{mech ?? '-'}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Board</td>
        <td class="w-[72px]">{{board ?? '-'}}</td>
        <td class="w-[104px]">Binding</td>
        <td>{{binding ?? '-'}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Battipenna</td>
        <td class="w-[72px]">{{battipenna ?? '-'}}</td>
        <td class="w-[104px]">Fork</td>
        <td>{{fork ?? '-'}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Cordiera</td>
        <td class="w-[72px]">{{cordiera ?? '-'}}</td>
        <td class="w-[104px]">Corde</td>
        <td>{{corde ?? '-'}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Pick up</td>
        <td>{{pickUp ?? '-'}}</td>
        <td class="w-[104px]">Tastiera</td>
        <td>{{tastiera ?? '-'}}</td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped lang="scss">

</style>