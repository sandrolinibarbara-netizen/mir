<script setup lang="ts">
definePageMeta({
  middleware: "auth"
})

type CheckoutSummary = {
  originalAmount: number,
  amountDueNow: number,
  currency: string,
  promoCode?: {
    id: string,
    code: string,
    label: string
  },
  message?: string
}

const router = useRoute();
const id = router.params.id as string;
const userStore = useUserStore();
const {isLoading, currentUser} = storeToRefs(userStore);

const bulletPoints = [
  'Ability to browse the portal without any limitations',
  'You may take advantage of the fee-based services offered by MIR',
  'Once enabled, you will be able to enter instruments within the limits of the stipulated conditions',
  'May apply for TAGs to be included in instruments or within insurance certificates',
]

const checkoutSummary = ref<CheckoutSummary | null>(null);
const isCheckoutSummaryLoading = ref(false);
const promoCodeInput = ref('');
const promoCodeError = ref('');

userStore.getSub(id, true);

const currentSubType = computed(() => currentUser.value.sub?.[0]?.type ?? '');

const planDetails = computed(() => {
  if(currentSubType.value === 'Visitor') {
    return {
      checked: 2,
    }
  }

  return {
    checked: 4,
  }
});

const notChecked = computed(() => {
  if(planDetails.value.checked) {
    return bulletPoints.length - planDetails.value.checked
  }

  return bulletPoints.length
});

const planArr = computed(() => currentUser.value.sub?.[0]?.chosenPlan);
const checkoutStripeId = computed(() =>
  currentUser.value.sub?.[0]?.user?.stripeID
  ?? currentUser.value.sub?.[0]?.user?.attributes?.stripeID
  ?? currentUser.value.stripeID
  ?? ''
);

const displayCurrency = computed(() => checkoutSummary.value?.currency ?? planArr.value?.currency ?? 'eur');
const originalAmount = computed(() => checkoutSummary.value?.originalAmount ?? planArr.value?.unit_amount ?? 0);
const fallbackAmountDueNow = computed(() => {
  if(currentSubType.value === 'Visitor')
    return 0;

  if(currentSubType.value === 'Instrument Maker')
    return 6000;

  return planArr.value?.unit_amount ?? 0;
});
const amountDueNow = computed(() => checkoutSummary.value?.amountDueNow ?? fallbackAmountDueNow.value);
const hasDiscount = computed(() => currentSubType.value !== 'Visitor' && amountDueNow.value < originalAmount.value);
const appliedPromoCode = computed(() => checkoutSummary.value?.promoCode?.code ?? '');
const promoCodeMessage = computed(() => {
  if(!checkoutSummary.value?.promoCode?.code)
    return '';

  if(checkoutSummary.value.message)
    return checkoutSummary.value.message;

  return `Codice ${checkoutSummary.value.promoCode.code} applicato (${checkoutSummary.value.promoCode.label}).`;
});

function formatAmount(amount: number, currency: string) {
  return new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(amount / 100);
}

async function refreshCheckoutSummary(promoCode?: string) {
  if(!planArr.value?.product?.id || !planArr.value?.recurring?.interval || !checkoutStripeId.value || !currentSubType.value)
    return;

  isCheckoutSummaryLoading.value = true;

  try {
    checkoutSummary.value = await $fetch<CheckoutSummary>('/api/subscription/preview', {
      method: 'POST',
      body: {
        productID: planArr.value.product.id,
        customerID: checkoutStripeId.value,
        subType: currentSubType.value,
        interval: planArr.value.recurring.interval,
        promoCode,
      },
    });

    promoCodeError.value = '';

    if(checkoutSummary.value?.promoCode?.code)
      promoCodeInput.value = checkoutSummary.value.promoCode.code;
  } catch(error: any) {
    if(promoCode)
      promoCodeError.value = error?.data?.statusMessage ?? error.message ?? 'Impossibile applicare il codice sconto.';
  } finally {
    isCheckoutSummaryLoading.value = false;
  }
}

async function applyPromoCode() {
  const promoCode = promoCodeInput.value.trim();

  if(!promoCode) {
    promoCodeError.value = 'Inserisci un codice sconto.';

    return;
  }

  await refreshCheckoutSummary(promoCode);
}

async function removePromoCode() {
  promoCodeInput.value = '';
  promoCodeError.value = '';
  await refreshCheckoutSummary();
}

watch(() => [
  planArr.value?.product?.id,
  planArr.value?.recurring?.interval,
  checkoutStripeId.value,
  currentSubType.value,
], async([productId, interval, stripeId, subType]) => {
  if(!productId || !interval || !stripeId || !subType)
    return;

  await refreshCheckoutSummary(appliedPromoCode.value || undefined);
}, {
  immediate: true,
});
</script>

<template>

  <section class="w-screen h-screen flex align-center justify-center">
    <div v-if="isLoading === true"><Loader/></div>
    <div v-else class="w-[90%] p-7 flex gap-8 justify-between bg-white rounded">
      <div v-if="!currentUser.sub?.length" class="w-full py-12 text-center">
        <p class="text-lg font-medium">No subscription available for this user.</p>
      </div>
      <template v-else>
      <div class="w-[49.9%]">
        <h2 class="font-bold text-0.5lg text-regular">Cart</h2>
        <div class="mb-4 mt-8 flex justify-between align-baseline">
          <div class="flex flex-col w-3/4">
            <p>
              <em>{{currentSubType}} Plan</em>
            </p>
            <ul class="py-6">
              <li v-for="n in planDetails.checked" :key="n" class="text-sm flex gap-2 text-start">
                <Check width="24px" height="24px" class="pb-1"/>
                <span class="w-[470px] inline-block">
                  {{bulletPoints[n-1]}}
                </span>
              </li>
              <li v-for="n in notChecked" :key="n" class="text-inactive text-sm line-through flex gap-2 text-start">
                <Minus width="24px" height="24px" class="pb-1"/>
                {{bulletPoints[planDetails.checked + n - 1]}}
              </li>
            </ul>
          </div>
          <p v-if="currentSubType === 'Visitor'" class="whitespace-no-wrap">First year free
            <span class="pl-2 line-through">{{formatAmount(originalAmount, displayCurrency)}}</span>
          </p>
          <p v-else-if="hasDiscount" class="whitespace-no-wrap">{{formatAmount(amountDueNow, displayCurrency)}}
            <span class="pl-2 line-through">{{formatAmount(originalAmount, displayCurrency)}}</span>
          </p>
          <p v-else class="whitespace-no-wrap">{{formatAmount(originalAmount, displayCurrency)}}</p>
        </div>
        <v-divider :thickness="1" :opacity="100"></v-divider>
        <div v-if="checkoutSummary?.promoCode" class="my-4 flex justify-between gap-4 align-baseline">
          <p class="text-sm">Discount code {{checkoutSummary.promoCode.code}}</p>
          <p class="text-sm text-green-700 text-end">{{checkoutSummary.promoCode.label}}</p>
        </div>
        <v-divider v-if="checkoutSummary?.promoCode" :thickness="1" :opacity="100"></v-divider>
        <div class="my-4 flex justify-between align-baseline">
          <p class="font-semibold text-0.5lg">Total</p>
          <p v-if="currentSubType === 'Visitor'" class="text-xl font-semibold">First year free
            <span class="inline-block pl-2 text-xl font-semibold line-through">{{formatAmount(originalAmount, displayCurrency)}}</span>
          </p>
          <p v-else-if="hasDiscount" class="text-xl font-semibold">{{formatAmount(amountDueNow, displayCurrency)}}
            <span class="inline-block pl-2 text-xl font-semibold line-through">{{formatAmount(originalAmount, displayCurrency)}}</span>
          </p>
          <p v-else class="text-xl font-semibold">{{formatAmount(originalAmount, displayCurrency)}}</p>
        </div>
      </div>

      <v-divider :vertical=true :thickness="1" :opacity="100"></v-divider>

      <div class="w-[49.9%]">
        <div class="rounded border border-slate-200 p-4">
          <p class="font-semibold text-base">Discount code</p>
          <div class="mt-4 flex flex-col gap-2 sm:flex-row">
            <input
              v-model="promoCodeInput"
              type="text"
              placeholder="Enter your discount code"
              class="w-full rounded border border-slate-300 px-4 py-2 outline-none focus:border-sky-500"
            >
            <button
              type="button"
              class="rounded bg-slate-900 px-4 py-2 text-white disabled:cursor-not-allowed disabled:bg-slate-400"
              :disabled="isCheckoutSummaryLoading"
              @click="applyPromoCode"
            >
              Apply
            </button>
            <button
              v-if="appliedPromoCode"
              type="button"
              class="rounded border border-slate-300 px-4 py-2 text-slate-700"
              :disabled="isCheckoutSummaryLoading"
              @click="removePromoCode"
            >
              Remove
            </button>
          </div>
          <p v-if="promoCodeError" class="mt-3 text-sm text-red-600">{{promoCodeError}}</p>
          <p v-else-if="promoCodeMessage" class="mt-3 text-sm text-green-700">{{promoCodeMessage}}</p>
          <p v-if="isCheckoutSummaryLoading" class="mt-3 text-xs text-slate-500">Updating total...</p>
        </div>

        <Checkout
          v-if="planArr"
          :price="planArr.unit_amount"
          :sub-id="planArr.product.id"
          :sub-type="currentSubType"
          :interval="planArr.recurring.interval"
          :customer-id="checkoutStripeId"
          :promo-code="appliedPromoCode"
          id="#paymentEl"
        />
        <div v-else class="py-8">
          <Loader/>
        </div>
      </div>
      </template>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>
