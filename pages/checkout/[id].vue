<script setup lang="ts">
definePageMeta({
  middleware: "auth"
})

const router = useRoute();
const id = router.params.id;
const userStore = useUserStore();
const {isLoading, currentUser} = storeToRefs(userStore);

const bulletPoints = [
  'Ability to browse the portal without any limitations',
  'You may take advantage of the fee-based services offered by MIR',
  'Once enabled, you will be able to enter instruments within the limits of the stipulated conditions',
  'May apply for TAGs to be included in instruments or within insurance certificates',
]

userStore.getSub(id);

const planDetails = computed(() => {
    if(currentUser.value.sub.type === 'Visitor') {
      return {
        subPrice: 120,
        checked: 2
      }
    } else if(currentUser.value.sub.type === 'Constructor') {
      return {
        subPrice: 120,
        checked: 4
      }
    } else {
      return {
        subPrice: 120,
        checked: 4
      }
    }
  })
const notChecked = computed(() => {
  if(planDetails.value.checked) {
    return bulletPoints.length - planDetails.value.checked
  } else {
    return bulletPoints.length
  }
})
</script>

<template>

  <section class="w-screen h-screen flex align-center justify-center">
    <div v-if="isLoading === true"><Loader/></div>
    <div v-else class="w-[90%] p-7 flex gap-8 justify-between bg-white rounded">
      <div class="w-[49.9%]">
        <h2 class="font-bold text-0.5lg text-regular">Cart</h2>
        <div class="mb-4 mt-8 flex justify-between align-baseline">
          <div class="flex flex-col w-3/4">
            <p><em>{{currentUser.sub.type === 'Constructor'? 'Instrument Maker' : currentUser.sub.type}}</em> Plan</p>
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
          <p class="text-lg">{{planDetails.subPrice}}€</p>
        </div>
        <v-divider :thickness="1" :opacity="100"></v-divider>
        <div class="my-4 flex justify-between align-baseline">
          <p class="font-semibold text-0.5lg">Total</p>
          <p class="text-xl font-semibold">{{planDetails.subPrice}}€</p>
        </div>
      </div>

      <v-divider :vertical=true :thickness="1" :opacity="100"></v-divider>

      <div class="w-[49.9%]">
        <Checkout :price=planDetails.subPrice id="#paymentEl"/>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>