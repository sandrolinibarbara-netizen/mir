<script setup lang="ts">
type Instrument = {
  width: string,
  owner: string | undefined,
  type: string | undefined,
  name?: string | undefined,
  yearOfConstruction?: number | undefined,
  bottom?: string | undefined,
  strips?: string | undefined,
  board?: string | undefined,
  measurements?: string | undefined,
  topWidth?: string | undefined,
  centralWidth?: string | undefined,
  bottomWidth?: string | undefined,
  tag?: string | undefined,
  fork?: string | undefined,
  bridge?: string | undefined,
  varnish?: string | undefined,
  paletta?: string | undefined,
  manico?: string | undefined,
  mech?: string | undefined,
  binding?: string | undefined,
  battipenna?: string | undefined,
  cordiera?: string | undefined,
  corde?: string | undefined,
  pickUp?: string | undefined,
  tastiera?: string | undefined,
  description?: string | undefined,
  color?: 'braun' | 'h-orange'
}

const props = defineProps<Instrument>()
</script>

<template>
  <div :class="`${width}`">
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
        {{!description || description === '' ? '-' : description}}
      </p>
    </div>
    <table class="text-xs w-full">
      <tbody v-if="type === 'Violin'">
        <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
          <td class="w-[72px]">Name</td>
          <td class="w-[72px]">{{!name || name === '' ? '-' : name}}</td>
          <td class="w-[104px]">Top width</td>
          <td>{{!topWidth || topWidth === '' ? '-' : topWidth}}</td>
        </tr>
        <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
          <td class="w-[72px]">Year</td>
          <td class="w-[72px]">{{!yearOfConstruction ? '-' : yearOfConstruction}}</td>
          <td class="w-[104px]">Central width</td>
          <td>{{!centralWidth || centralWidth === '' ? '-' : centralWidth}}</td>
        </tr>
        <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
          <td class="w-[72px]">Varnish</td>
          <td class="w-[72px]">{{!varnish || varnish === '' ? '-' : varnish}}</td>
          <td class="w-[104px]">Bottom width</td>
          <td>{{!bottomWidth || bottomWidth === '' ? '-' : bottomWidth}}</td>
        </tr>
        <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
          <td class="w-[72px]">Board</td>
          <td class="w-[72px]">{{!board || board === '' ? '-' : board}}</td>
          <td class="w-[104px]">Tag</td>
          <td>{{!tag || tag === '' ? '-' : tag}}</td>
        </tr>
        <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
          <td class="w-[72px]">Bottom</td>
          <td class="w-[72px]">{{!bottom || bottom === '' ? '-' : bottom}}</td>
          <td class="w-[104px]">Fork</td>
          <td>{{!fork || fork === '' ? '-' : fork}}</td>
        </tr>
        <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
          <td class="w-[72px]">Strips</td>
          <td class="w-[72px]">{{!strips || strips === '' ? '-' : strips}}</td>
          <td class="w-[104px]">Bridge</td>
          <td>{{!bridge || bridge === '' ? '-' : bridge}}</td>
        </tr>
        <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
          <td class="w-[72px]">Size</td>
          <td>{{!measurements || measurements === '' ? '-' : measurements}}</td>
        </tr>
      </tbody>
      <tbody v-if="type === 'Electric Guitar'">
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Name</td>
        <td class="w-[72px]">{{!name || name === '' ? '-' : name}}</td>
        <td class="w-[104px]">Paletta</td>
        <td>{{!paletta || paletta === '' ? '-' : paletta}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Year</td>
        <td class="w-[72px]">{{!yearOfConstruction || yearOfConstruction === '' ? '-' : yearOfConstruction}}</td>
        <td class="w-[104px]">Manico</td>
        <td>{{!manico || manico === '' ? '-' : manico}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Varnish</td>
        <td class="w-[72px]">{{!varnish || varnish === '' ? '-' : varnish}}</td>
        <td class="w-[104px]">Mechanics</td>
        <td>{{!mech || mech === '' ? '-' : mech}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Board</td>
        <td class="w-[72px]">{{!board || board === '' ? '-' : board}}</td>
        <td class="w-[104px]">Binding</td>
        <td>{{!binding || binding === '' ? '-' : binding}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Battipenna</td>
        <td class="w-[72px]">{{!battipenna || battipenna === '' ? '-' : battipenna}}</td>
        <td class="w-[104px]">Fork</td>
        <td>{{!fork || fork === '' ? '-' : fork}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Cordiera</td>
        <td class="w-[72px]">{{!cordiera || cordiera === '' ? '-' : cordiera}}</td>
        <td class="w-[104px]">Corde</td>
        <td>{{!corde || corde === '' ? '-' : corde}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Pick up</td>
        <td>{{!pickUp || pickUp === '' ? '-' : pickUp}}</td>
        <td class="w-[104px]">Tastiera</td>
        <td>{{!tastiera || tastiera === '' ? '-' : tastiera}}</td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped lang="scss">

</style>