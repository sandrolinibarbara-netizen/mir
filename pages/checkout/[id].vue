<script setup lang="ts">
definePageMeta({
  middleware: "auth"
})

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

userStore.getSub(id, true);
console.log(currentUser.value.sub[0]);

const planDetails = computed(() => {
    if(currentUser.value.sub[0].type === 'Visitor') {
      return {
        checked: 2
      }
    } else if(currentUser.value.sub[0].type === 'Instrument Maker') {
      return {
        checked: 4
      }
    } else {
      return {
        checked: 4
      }
    }
  });
const notChecked = computed(() => {
  if(planDetails.value.checked) {
    return bulletPoints.length - planDetails.value.checked
  } else {
    return bulletPoints.length
  }
});

// const visitorChosenPlan = ref('');
const planArr = computed(() => currentUser.value.sub[0].chosenPlan)

// function choosePlan(e) {
//   visitorChosenPlan.value = e.currentTarget.value;
//   console.log(visitorChosenPlan.value)
// }
//
// function changeRecurrence() {
//   visitorChosenPlan.value === '0'
//       ? visitorChosenPlan.value = '1'
//       : visitorChosenPlan.value = '0'
// }
</script>

<template>

  <section class="w-screen h-screen flex align-center justify-center">
    <div v-if="isLoading === true"><Loader/></div>
    <div v-else class="w-[90%] p-7 flex gap-8 justify-between bg-white rounded">
<!--      <div v-if="currentUser.sub[0].type === 'Visitor' && visitorChosenPlan === ''" class="w-[49.9%]">-->
<!--        <div class="flex flex-col align-center justify-center w-full gap-4">-->
<!--          <button v-for="(option, index) in currentUser.sub[0].chosenPlan" :value="index" :key="option.product.id" type="button"-->
<!--                  @click="(e) => choosePlan(e)"-->
<!--                  class="w-full flex align-center justify-between p-7 rounded border hover:bg-visitor hover:text-white"-->
<!--          >-->
<!--            <span class="text-regular">Visitor {{capitalFirst(option.recurring.interval)}}ly</span>-->
<!--            <span>{{(option.unit_amount/100).toFixed(2)}}€ / {{option.recurring.interval}}</span>-->
<!--          </button>-->
<!--        </div>-->
<!--      </div>-->
      <div class="w-[49.9%]">
        <h2 class="font-bold text-0.5lg text-regular">Cart</h2>
        <div class="mb-4 mt-8 flex justify-between align-baseline">
          <div class="flex flex-col w-3/4">
            <p>
<!--              <em v-if="currentUser.sub[0].type === 'Visitor'">{{currentUser.sub[0].type}} {{capitalFirst(planArr.recurring.interval)}}ly Plan</em>-->
              <em>{{currentUser.sub[0].type}} Plan</em>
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
          <p v-if="currentUser.sub[0].type === 'Visitor'" class="whitespace-no-wrap">First year free
            <span class="pl-2 line-through">{{(planArr.unit_amount / 100).toFixed(2)}}€</span>
          </p>
          <p v-else-if="currentUser.sub[0].type === 'Instrument Maker'" class="whitespace-no-wrap">60.00€
            <span class="pl-2 line-through">{{(planArr.unit_amount / 100).toFixed(2)}}€</span>
          </p>
          <p v-else class="whitespace-no-wrap">{{(planArr.unit_amount / 100).toFixed(2)}}€</p>
        </div>
        <v-divider :thickness="1" :opacity="100"></v-divider>
        <div class="my-4 flex justify-between align-baseline">
          <p class="font-semibold text-0.5lg">Total</p>
          <p v-if="currentUser.sub[0].type === 'Visitor'" class="text-xl font-semibold">First year free
            <span class="inline-block pl-2 text-xl font-semibold line-through">{{(planArr.unit_amount / 100).toFixed(2)}}€</span>
          </p>
          <p v-else-if="currentUser.sub[0].type === 'Instrument Maker'" class="text-xl font-semibold">60.00€
            <span class="inline-block pl-2 text-xl font-semibold line-through">{{(planArr.unit_amount / 100).toFixed(2)}}€</span>
          </p>
          <p v-else class="text-xl font-semibold">{{(planArr.unit_amount / 100).toFixed(2)}}€</p>
        </div>
<!--        <div v-if="currentUser.sub[0].type === 'Visitor'">-->
<!--          <button @click="changeRecurrence" class="w-full p-4 rounded border hover:bg-visitor hover:text-white">-->
<!--            Change payment recurrence-->
<!--          </button>-->
<!--        </div>-->
      </div>

      <v-divider :vertical=true :thickness="1" :opacity="100"></v-divider>

      <div class="w-[49.9%]">
<!--        <div v-if="currentUser.sub[0].type === 'Visitor' && visitorChosenPlan === ''" class="p-7 w-full text-center">-->
<!--          Please choose a plan-->
<!--        </div>-->
        <Checkout
                  :price=planArr.unit_amount
                  :sub-id="planArr.product.id"
                  :sub-type="currentUser.sub[0].type"
                  :interval="planArr.recurring.interval"
                  id="#paymentEl"
        />
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>