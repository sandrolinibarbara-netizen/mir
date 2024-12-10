<script setup lang="ts">
import {navigate} from "@/composables/navigate";

const router = useRoute();
const id = router.params.id;
const userStore = useUserStore();
const {isLoading, currentUser} = storeToRefs(userStore);

if(currentUser.value.id !== id) {
  navigate('/permission-denied');
}
userStore.getSub(id);
const disableButton = ref(false)
  const subPrice = computed(() => {
    if(currentUser.value.sub.type === 'SimpleUser') {
      return '199,00'
    } else if(currentUser.value.sub.type === 'Constructor') {
      return '299,00'
    } else {
      return '399,00'
    }
  })
async function goTo() {
  disableButton.value = true;
  await userStore.updateUserACL();
  disableButton.value = false;
}
</script>

<template>

  <section class="w-screen h-screen flex align-center justify-center">
    <div v-if="isLoading === true">Loading...</div>
    <div v-else class="w-[90%] p-7 flex gap-8 justify-between bg-white rounded">
      <div class="w-[49.9%]">
        <img class="mb-4" alt="stripe" src="@/assets/images/stripe.png"/>
        <button v-if="!disableButton" @click="goTo" class="w-full bg-sky-600 rounded px-4 py-2 text-white" >Pay</button>
        <button v-else type="button" class="rounded px-4 py-2 bg-gray-200" disabled>
          <v-progress-circular size="15" indeterminate="disable-shrink"></v-progress-circular>
        </button>
      </div>
      <v-divider :vertical=true :thickness="1" :opacity="100"></v-divider>
      <div class="w-[49.9%]">
        <h2 class="font-bold text-0.5lg text-regular">Cart</h2>
        <div class="mb-4 mt-8 flex justify-between align-baseline">
          <p>{{currentUser.sub.type}} Plan</p>
          <p class="text-lg">{{subPrice}}€</p>
        </div>
        <v-divider :thickness="1" :opacity="100"></v-divider>
        <div class="my-4 flex justify-between align-baseline">
          <p class="font-semibold text-0.5lg">Total</p>
          <p class="text-xl font-semibold">{{subPrice}}€</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>