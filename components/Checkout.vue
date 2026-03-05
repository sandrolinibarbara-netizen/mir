<script setup lang="ts">
import {loadStripe, type Stripe, type StripeElements} from "@stripe/stripe-js";

  type SubType = {
    price: number,
    subId: string,
    subType: string,
    interval: string,
    id: string
  }

  const props = defineProps<SubType>();

  const config = useRuntimeConfig();
  let stripe: Stripe | null;
  const loadingStripe = ref(false);
  let elements: StripeElements;
  const errorMessage = ref('')

  const userStore = useUserStore();
  const {currentUser} = storeToRefs(userStore)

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

    console.log(props.subId, props.subType)

    try {
      const stripeId = currentUser.value.stripeID;

      const {subscriptionId, clientSecret} = await $fetch('/api/subscription/checkout', {
        method: 'POST',
        body: {
          productID: props.subId,
          customerID: stripeId,
          subType: props.subType,
          interval: props.interval
        }
      })

      const {error: submitError} = await elements.submit();
      if(submitError) {
        return;
      } else {
        if(props.subType === 'Visitor') {
          await navigateTo('/subscription/success');
        }
      }

      if(props.subType !== 'Visitor') {
        const {error} = await stripe.confirmPayment({
          elements,
          clientSecret,
          confirmParams: {
            // return_url: "https://mirweb.it/subscription/success"
            return_url: "http://localhost:3000/subscription/success"
            // return_url: "https://mir-test.netlify.app/subscription/success"
          }
        })
        if(error.type === 'card_error' || error.type === 'validation_error') {
          errorMessage.value = error.message as string;
        } else {
          console.log('yeeee')
        }

      }

    } catch(error) {
      await navigateTo('/error');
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