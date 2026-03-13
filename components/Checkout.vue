<script setup lang="ts">
import {loadStripe, type Stripe, type StripeElements} from "@stripe/stripe-js";

  type SubType = {
    price: number,
    subId: string,
    subType: string,
    interval: string,
    customerId: string,
    promoCode?: string,
    id: string
  }

  const props = defineProps<SubType>();

  const config = useRuntimeConfig();
  let stripe: Stripe | null;
  const loadingStripe = ref(false);
  let elements: StripeElements;
  const errorMessage = ref('')
  onMounted(async() => {
    loadingStripe.value = true;
    stripe = await loadStripe(config.public.stripePublic);
    elements = stripe!.elements({
      mode: 'subscription',
      amount: props.price,
      currency: 'eur'
    })
    const paymentEl = elements.create('payment');
    paymentEl.mount(props.id);
    loadingStripe.value = false;
  })

async function handleSubmit() {
    if(loadingStripe.value === true) return;
    if(!stripe || !elements) return;
    loadingStripe.value = true;
    errorMessage.value = '';

    try {
      const {clientSecret} = await $fetch<{ clientSecret?: string }>('/api/subscription/checkout', {
        method: 'POST',
        body: {
          productID: props.subId,
          customerID: props.customerId,
          subType: props.subType,
          interval: props.interval,
          promoCode: props.promoCode,
        }
      })

      const {error: submitError} = await elements.submit();
      if(submitError) {
        errorMessage.value = submitError.message as string;
        loadingStripe.value = false;
        return;
      }

      if(!clientSecret) {
        await navigateTo('/subscription/success');
      } else {
        const returnUrl = `${window.location.origin}/subscription/success`;
        const {error} = await stripe.confirmPayment({
          elements,
          clientSecret,
          confirmParams: {
            return_url: returnUrl,
          }
        })
        if(error && (error.type === 'card_error' || error.type === 'validation_error')) {
          errorMessage.value = error.message as string;
        }
      }
    } catch(error: any) {
      errorMessage.value = error.data?.statusMessage ?? error.message;
      console.log(error.message);
    }
  loadingStripe.value = false;
}
</script>

<template>
  <div id="paymentEl"></div>
  <div v-if='errorMessage !== ""' class="rounded px-4 py-2 bg-red-500 text-white mt-8 w-full">{{errorMessage}}</div>
  <button v-if="loadingStripe === true" type="button" class="rounded px-4 py-2 bg-gray-200 mt-8 w-full" disabled>
    <v-progress-circular size="15" indeterminate="disable-shrink"></v-progress-circular>
  </button>
  <button v-else @click="handleSubmit" class="w-full bg-sky-600 rounded px-4 py-2 text-white mt-8" >Pay</button>
</template>

<style scoped lang="scss">

</style>
