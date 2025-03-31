<script setup lang="ts">
import {loadStripe, type Stripe, type StripeElements} from "@stripe/stripe-js";

  type SubType = {
    price: number,
    id: string
  }

  const props = defineProps<SubType>();

  const config = useRuntimeConfig();
  let stripe: Stripe | null;
  const loadingStripe = ref(false);
  let elements: StripeElements;

  const router = useRouter();
  const userStore = useUserStore();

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

    try {
      const response = await $fetch('/api/subscription/checkout', {
        method: 'POST',
        body: {
          productID: 'prod_S2kYLZJg4uKUT6'
        }
      })
    //   SE FOSSE UN PAYMENT, MA E' UNA SUB
    //   const {secret: clientSecret} = response;
    //
    //   const {error: submitError} = await elements.submit();
    //   if(submitError) {
    //     loadingStripe.value = false;
    //     return;
    //   }
    //
    //   const {error} = await stripe.confirmPayment({
    //     elements,
    //     clientSecret,
    //     confirmParams: {
    //       return_url: 'http://localhost:3000/subscription/success'
    //     }
    //   })
    //   loadingStripe.value = false;
    //   if(error.type === 'card_error' || error.type === 'validation_error') {
    //     await router.push('/error');
    //   } else {
    //     // funziona?
    //     await userStore.updateUserACL();
    //   }
    //
    // } catch(error) {
    //   await router.push('/error');
    //   console.log(error.message);
    // }
}
</script>

<template>
  <div id="paymentEl"></div>
  <button v-if="loadingStripe === true" type="button" class="rounded px-4 py-2 bg-gray-200 mt-8 w-full" disabled>
    <v-progress-circular size="15" indeterminate="disable-shrink"></v-progress-circular>
  </button>
  <button v-else @click="handleSubmit" class="w-full bg-sky-600 rounded px-4 py-2 text-white mt-8" >Pay</button>
</template>

<style scoped lang="scss">

</style>