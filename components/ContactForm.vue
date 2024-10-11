<script setup lang="ts">
  interface Title {
    title: string,
    titleAlign: 'start' | 'center'
  }
  const props = defineProps<Title>();
  const titleReg = computed(() => props.title.split(' ')[1]);
  const titleItalic = computed(() => props.title.split(' ')[0])
</script>

<template>
  <div :class="`w-[50%] text-${props.titleAlign}`">
    <h2 class="pt-8 pb-12"><em class="font-italic text-9xlb text-braun">{{titleItalic}}</em><span v-if="titleReg" class="ml-4 font-regular text-9xlb text-braun">{{titleReg}}</span></h2>
  </div>
  <form class="w-[50%]">
    <div class="flex flex-col gap-4">
      <div class="flex gap-4 w-full">
        <div class="flex flex-col w-2/4">
          <label for="name-surname" class="text-slate-950 font-light pl-1">Nome e Cognome</label>
          <input type="text" id="name-surname" class="p-2 rounded bg-white" style="border: #D4712F solid 1px" placeholder="es.: Mario Rossi"/>
        </div>
        <div class="flex flex-col w-2/4">
          <label for="email" class="text-slate-950 font-light pl-1">Email</label>
          <input type="text" id="email" class="p-2 rounded bg-white" style="border: #D4712F solid 1px" placeholder="es.: test@gmail.com"/>
        </div>
      </div>
      <div class="flex flex-col">
        <label for="message" class="text-slate-950 font-light pl-1">Messaggio</label>
        <textarea type="text" id="message" class="p-2 rounded bg-white" style="border: #D4712F solid 1px" placeholder="es.: Il tuo messaggio"/>
      </div>
      <div class="flex flex-col mt-4 px-2">
        <label class="text-sm"><input type="checkbox"/> Accetto e dichiaro di aver letto e compreso le politiche del sito.</label>
        <label class="text-sm"><input type="checkbox"/> Iscrivendoti, accetti i nostri Termini di Utilizzo e la nostra Informativa sulla Privacy.</label>
      </div>
    </div>
    <div class="py-8 w-full text-end">
      <ButtonCta content="Send" color="braun"/>
    </div>
  </form>
</template>

<style scoped lang="scss">

</style>