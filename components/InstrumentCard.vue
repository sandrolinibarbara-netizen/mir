<script setup lang="ts">
  const props = defineProps({
    owner: {
      default: 'Mario Rossi',
      type: String
    },
    description: {
      default: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam efficitur eros ante, vitae rutrum erat tristique nec.Sed efficitur elementum vehicula. Praesent a tortor ac sem gravida maximus ut nec dolor. nteger eu sem accumsan augue rutrum semper. Curabitur tellus metus, laoreet eget consequat ac, tempor non nisl.",
      type: String
    },
    name: {
      default: 'Violin',
      type: String
    },
    widthSup: {
      default: '##@#@##',
      type: String
    },
    year: {
      default: 1896,
      type: Number
    },
    widthCentr: {
      default: '##@#@##',
      type: String
    },
    varnish: {
      default: '##@#@##',
      type: String
    },
    widthInf: {
      default: '##@#@##',
      type: String
    },
    board: {
      default: '##@#@##',
      type: String
    },
    widthTag: {
      default: '##@#@##',
      type: String
    },
    bottom: {
      default: '##@#@##',
      type: String
    },
    fork: {
      default: '##@#@##',
      type: String
    },
    strips: {
      default: '##@#@##',
      type: String
    },
    bridge: {
      default: '##@#@##',
      type: String
    },
    size: {
      default: '##@#@## x ###@#@# x @#@#@#@#@',
      type: String
    },
    color: {
      default: 'braun',
      type: String
    }
  })
</script>

<template>
  <img class="object-cover object-center h-[85%] w-[300px] rounded" src="@/assets/images/2a62f135df95431cd1d9bd9198447e1a.png" alt="subscribe-violin"/>
  <div class="max-w-[640px]">
    <H3 :title-italic="`${name}`" :title-reg="`${year}`" class="pt-2 pb-4" :color-italic="`${color}`" :color-reg="`${color}`"/>
    <div class="flex gap-6 text-xs border-slate-950 py-2" style="border-bottom-width: 1px">
      <p>Collezionista</p>
      <p class="text-justify">
        {{owner}}
      </p>
    </div>
    <div class="flex gap-6 text-xs border-slate-950 py-2" style="border-bottom-width: 1px">
      <p>Descrizione</p>
      <p class="text-justify">
        {{description}}
      </p>
    </div>
    <table class="text-xs w-100">
      <tbody>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Nome</td>
        <td class="w-[72px]">{{name}}</td>
        <td class="w-[104px]">Larghezza superiore</td>
        <td>{{widthSup}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Anno</td>
        <td class="w-[72px]">{{year}}</td>
        <td class="w-[104px]">Larghezza centrale</td>
        <td>{{widthCentr}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Vernice</td>
        <td class="w-[72px]">{{varnish}}</td>
        <td class="w-[104px]">Larghezza inferiore</td>
        <td>{{widthInf}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Tavola</td>
        <td class="w-[72px]">{{board}}</td>
        <td class="w-[104px]">Larghezza etichetta</td>
        <td>{{widthTag}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Fondo</td>
        <td class="w-[72px]">{{bottom}}</td>
        <td class="w-[104px]">Diapason</td>
        <td>{{fork}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Fasce a testa</td>
        <td class="w-[72px]">{{strips}}</td>
        <td class="w-[104px]">Ponticello</td>
        <td>{{bridge}}</td>
      </tr>
      <tr class="flex gap-12 p-3 border-slate-950" style="border-bottom-width: 1px">
        <td class="w-[72px]">Misure</td>
        <td>{{size}}</td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped lang="scss">

</style>