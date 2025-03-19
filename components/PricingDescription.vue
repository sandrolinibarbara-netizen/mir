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
          For those exclusively interested in the consultation, simply log in from the register
          button and proceed to payment, in the form and manner
          provided for and can be carried out either as an individual or as a legal person.
          Once the payment is made, the visitor will be enabled by MIR. Access to the
          consultation will automatically cease when the 30th day expires.
          By registering, the visitor will be able to take advantage of the services offered by
          MIR with particularly favorable rates such as:
          </p>
        <ul class="list-disc margin-left">
          <li>Cataloguing services for private and public collections for which we can
            provide appraisals, estimates, photographs of instruments of all kinds;</li>
          <li>Consultations regarding the protection and maintenance of instruments;</li>
          <li>Insurance consulting.</li>
        </ul>
      </div>
      <div v-else-if="type === 'instrument maker'">
        <p>
          Registration on the Portal of an instrument Maker can be done either as an
          individual or as a legal entity.
          Clicking on the <strong>SIGN UP</strong> button will activate the registration process, which will
          end with the subscription confirmation provided by MIR. The subscription will be
          <span class="underline">for one year</span> and will be renewable upon request.
          By registering, the Builder will be able to take advantage of the services offered by
          MIR with particularly favorable rates such as:
        </p>
        <ul class="list-disc margin-left">
          <li>Cataloguing services for private and public collections for which we can
            provide appraisals, estimates, photographs of instruments of all kinds;</li>
          <li>Consultations regarding the protection and maintenance of instruments;</li>
          <li>Insurance consulting.</li>
        </ul>
      </div>
      <div v-else-if="type === 'collector'">
        <p>
          The registration on the Portal of a collector, activated by clicking on the <strong>SIGN UP</strong>
        button, can be done either as an individual or as a legal entity, <span class="underline">either by private or
          public collectors</span>. In the case of a public collector, a responsible person must be
        indicated.
          The subscription will be <span class="underline">for one year, for an unlimited number of instruments</span>, and
        will be renewable upon request.
        By registering, the Builder will be able to take advantage of the services offered by
        MIR with particularly favorable rates such as:
        </p>
        <ul class="list-disc margin-left">
        <li>Cataloguing services for private and public collections for which we can
          provide appraisals, estimates, photographs of instruments of all kinds;</li>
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