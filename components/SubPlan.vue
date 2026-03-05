<script setup lang="ts">
import {useUserStore} from "@/stores/User";

type Plan = {
  name: string,
  price: number,
  checked: number,
  selectable?: boolean,
  month?: boolean
}

const userStore = useUserStore();
const {currentUser} = storeToRefs(userStore);

const buttonText = computed(() => {
  if(!currentUser.value.id) {
    return 'Login to subscribe'
  } else {
    return 'Subscribe'.toUpperCase()
  }
})

const link = computed(() => {
  if(!currentUser.value.id) {
    return '/login'
  } else if(currentUser.value.id && currentUser.value.role){
    return '/personal-area/profile/' + currentUser.value.id
  } else {
    return '/subscription/' + currentUser.value.id
  }
})

  const props = defineProps<Plan>()

  const color = computed(() => {
    if(props.name === 'Visitor') {
      return 'bg-visitor'
    } else if(props.name === 'Instrument Maker') {
      return 'bg-h-orange'
    } else {
      return 'bg-braun'
    }
  })

  const notChecked = computed(() => {
    if(props.checked) {
      return bulletPoints.length - props.checked
    } else {
      return bulletPoints.length
    }
  })

  const bulletPoints = [
    'Ability to browse the portal without any limitations',
    'You may take advantage of the fee-based services offered by MIR',
    'Once enabled, you will be able to enter instruments within the limits of the stipulated conditions',
    'May apply for TAGs to be included in instruments or within insurance certificates',
  ]
</script>

<template>
  <div :class="`rounded ${selectable ? 'w-full' : 'min-[1021px]:w-[calc(33%-1rem)] w-[90%]'} bg-white`" style="border: #61524C solid 1px">
    <div :class="`${color} rounded-t-[5px] p-4`">
      <h4 class="text-0.5xl text-menu font-italic">{{name}}</h4>
    </div>
      <h5 v-if="name !== 'Collector'" class="text-braun font-regular p-4" style="border-bottom: #61524C solid 1px">
        <span class="text-0.5xl line-through">€ {{price}},00 </span>
        <span class="text-md line-through">/ YEAR</span>
        <span class="text-md line-through"> (VAT excl.)</span>

        <br/>

        <span v-if="name === 'Visitor'" class="block pt-2 text-0.5xl">FIRST YEAR FREE</span>
        <span v-else class="block pt-2 text-0.5xl">€ 60,00 <span class="text-md">FIRST YEAR</span></span>
<!--        <span v-if="name === 'Visitor'" class="pt-4 text-sm  line-through"> or € 120,00 / year (VAT excl.)</span>-->
<!--        <span v-else class="pt-4 text-sm  line-through"> only billed annually</span>-->
      </h5>
    <h5 v-else class="text-braun font-regular p-4" style="border-bottom: #61524C solid 1px">
      <br/>
      <span class="pt-3 text-0.5xl block">PRICE UPON REQUEST</span>
    </h5>
    <div class="p-6">
      <ul class="py-6">
        <li v-for="n in props.checked" :key="n" class="text-sm text-slate-950 flex gap-2 text-start">
          <Check width="24px" height="24px" class="pb-1"/>
          <span class="w-[470px] inline-block">
            {{bulletPoints[n-1]}}
          </span>
        </li>
        <li v-for="n in notChecked" :key="n" class="text-inactive text-sm line-through flex gap-2 text-start">
          <Minus width="24px" height="24px" class="pb-1"/>
          {{bulletPoints[props.checked + n -1]}}
        </li>
      </ul>
      <div v-if="!selectable" class="text-end w-full">
        <ButtonCta v-if="name !== 'Collector'" :to="`${link}`" class="text-small" :content="buttonText" color="braun" :border="true" :stay=true />
        <ButtonCta v-else :to="`mailto:info@mirweb.it`" class="text-small" :content="`REQUEST PRICE`" color="braun" :border="true" :stay=false />

      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>