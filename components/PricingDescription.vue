<script setup lang="ts">
import {propertyName} from "@/composables/stringModders";

type Pricing = {
  type: 'visitor' | 'instrument maker' | 'collector'
}
  const props = defineProps<Pricing>()
</script>

<template>
  <div class="flex min-[1084px]:flex-row flex-col w-full gap-8 py-8" style="border-bottom: #61524C solid 1px;">
    <h3 class="title font-regular text-6xl min-[1084px]:w-1/3 w-full text-braun font-light">{{propertyName(type, ' ')}}</h3>
    <div class="min-[1084px]:w-2/3 w-full pt-4">
      <div v-if="type === 'visitor'">
        <p>
          If you are only interested in the consultation, simply log in via the <strong>REGISTER</strong> button and proceed to payment in the manner provided. This can be done either as an individual or as a legal entity. Once payment has been made, access to the consultation will be enabled by MIR. Access to the consultation will automatically expire after 30 days. By registering, visitors will be able to take advantage of MIR's services at particularly favourable rates, such as:
          </p>
        <ul class="list-disc margin-left">
          <li>Catalogue services for private and public collections, for which we can provide appraisals, estimates and photographs of instruments of all kinds;</li>
          <li>Consultations regarding the protection and maintenance of instruments;</li>
          <li>Insurance consulting.</li>
        </ul>
      </div>
      <div v-else-if="type === 'instrument maker'">
        <p>
          Registration on the Portal can be done either as an individual or as a legal entity. Clicking on the <strong>SIGN UP</strong> button will activate the registration process, which will end with subscription confirmation from MIR. The subscription lasts <span class="underline">for one year</span> and can be renewed upon request. Upon registration, the builder will be able to take advantage of MIR's services at particularly favourable rates, such as:
        </p>
        <ul class="list-disc margin-left">
          <li>Catalogue services for private and public collections, for which we can provide appraisals, estimates and photographs of instruments of all kinds;</li>
          <li>Consultations regarding the protection and maintenance of instruments;</li>
          <li>Insurance consulting.</li>
        </ul>
      </div>
      <div v-else-if="type === 'collector'">
        <p>
          Registration on the Portal can be done either as an individual or as a legal entity, <span class="underline">by either private or public collectors</span>
          , by clicking on the <strong>SIGN UP</strong> button. In the case of a public collector, a responsible person must be specified. The subscription is valid <span class="underline">for one year</span> and covers an unlimited number of instruments. It can be renewed upon request. Upon registration, the builder will be able to take advantage of MIR's services at particularly favourable rates, such as:
        </p>
        <ul class="list-disc margin-left">
        <li>Catalogue services for private and public collections, for which we can provide appraisals, estimates and photographs of instruments of all kinds;</li>
        <li>Consultations regarding the protection and maintenance of instruments;</li>
        <li>Insurance consulting.</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.margin-left li {
  margin-left: 1rem;
}
 @media all and (min-width:400px) {
   .title {
     font-size: 72px;
     line-height: 1;
   }
 }
</style>