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
  <div :class="`min-[1000px]:w-[50%] w-[80%] text-${props.titleAlign}`">
    <H2 :title-italic="`${titleItalic}`" :title-reg="`${titleReg ?? ''}`" class="pt-8 pb-12" color-italic="braun" color-reg="braun"/>
  </div>
  <form class="min-[1000px]:w-[50%] w-[80%]">
    <div class="flex flex-col gap-4">
      <div class="flex gap-4 w-full min-[1000px]:flex-row flex-col">
        <div class="flex flex-col min-[1000px]:w-2/4 w-full">
          <label for="name-surname" class="text-slate-950 font-light pl-1">Name and Surname</label>
          <input type="text" id="name-surname" class="p-2 rounded bg-white" placeholder="es.: Mario Rossi"/>
        </div>
        <div class="flex flex-col min-[1000px]:w-2/4 w-full">
          <label for="email" class="text-slate-950 font-light pl-1">Email</label>
          <input type="text" id="email" class="p-2 rounded bg-white" placeholder="es.: test@gmail.com"/>
        </div>
      </div>
      <div class="flex flex-col">
        <label for="message" class="text-slate-950 font-light pl-1">Message</label>
        <textarea type="text" id="message" class="p-2 rounded bg-white" placeholder="es.: Your message"/>
      </div>
      <div class="flex flex-col mt-4 px-2">
        <label class="text-sm flex align-center gap-2"><input type="checkbox"/> I have read and agree to the privacy policy, terms of service and community guidelines.</label>
      </div>
    </div>
    <div class="py-8 w-full text-end">
      <ButtonCta content="Send" color="braun"/>
    </div>
  </form>
</template>

<style scoped lang="scss">

</style>