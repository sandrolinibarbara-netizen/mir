<script setup lang="ts">
import PwResetButton from "@/components/PwResetButton.vue";
import checkTemp from "@/composables/checkDate";

definePageMeta({
  middleware: 'user'
})

const router = useRoute();
const id = router.params.id;

const userStore = useUserStore();
const {currentUser, userData, isLoading} = storeToRefs(userStore);

userStore.getUser(id);
const showModal = ref(false)
function deleteAccount() {
  userStore.destroyUser();
}
</script>

<template>
  <div v-if="isLoading === true" class="text-9xl h-screen text-h-orange flex align-center justify-center pt-32 font-regular"><Loader/></div>
  <section v-else class="w-[45vw] m-auto h-screen flex flex-col justify-center align-center">
    <div>
      <H2 title-italic="Profile" class="pt-8 pb-12 flex align-baseline justify-center flex-wrap" color-italic="slate-950" color-reg="slate-950"/>
    </div>
      <table class="w-full mb-8">
        <tbody class="w-full">
        <tr class="w-full" style="border-bottom: #020617 solid 1px">
          <td class="py-4 w-[25%]">Username</td>
          <td class="w-[45%]">{{userData.username}}</td>
          <td class="w-[30%]"></td>
        </tr>
        <tr style="border-bottom: #020617 solid 1px">
          <td class="py-4">Email</td>
          <td>{{userData.email}}</td>
          <td></td>
        </tr>
        <tr style="border-bottom: #020617 solid 1px">
          <td class="py-4">Password</td>
          <td>********</td>
          <td class="text-end">
            <PwResetButton :email="userData.email"/>
          </td>
        </tr>
        <tr>
          <td></td>
          <td></td>
          <td class="py-4 text-end">
            <button @click="showModal = true" class="rounded px-2 py-1 whitespace-nowrap text-white bg-red-600">Delete account</button>
          </td>
        </tr>
        </tbody>
      </table>
    <div id="modal-request" :class="`${showModal ? '' : 'hidden'} w-full h-full flex align-center justify-center fixed top-0 left-0 bg-slate-800/50`">
      <div class="rounded bg-white shadow-lg p-8 w-[600px] flex flex-col justify-center align-center gap-2">
        <h5 class="font-medium" >Are you sure to proceed?</h5>
        <div class="flex align-center gap-2">
          <button class="px-2 py-1 bg-sky-600 rounded text-white" @click="deleteAccount" >Yes</button>
          <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="showModal = false">No</button>
        </div>
      </div>
    </div>
    <div v-if="currentUser.sub.length === 0  && checkTemp(currentUser.createdAt)">
        <div class="mb-8">
          <p class="text-center text-sm"><strong>Please, keep in mind that this is just a temporary profile.</strong><br/>
            Your free trial is currently active, but keep in mind that it lasts only 2 days.<br/>
            To unlock the platform's features you have to subscribe to one of our plans.</p>
        </div>
        <div class="w-full text-end">
          <ButtonCta :stay=true content="Subscribe &rarr;" color="braun" :to="`/subscription/${id}`"/>
        </div>
    </div>

    <div v-else-if="currentUser.sub[0].userStatus.name === 'Approved'">
      <div class="mb-8">
        <p class="text-sm">Congratulations! Your subscription has been accepted. You may now proceed with the payment.</p>
      </div>
      <div class="w-full text-end">
        <ButtonCta :stay=true content="Go to checkout &rarr;" color="braun" :to="`/checkout/${id}`"/>
      </div>
    </div>
    <div v-else-if="currentUser.sub[0].userStatus.name === 'Rejected'">
      <div class="mb-8">
        <p class="text-sm">We're sorry to inform you that your subscription has been rejected. Please contact the administration to understand what went wrong,</p>
      </div>
    </div>

    <div v-else-if="!checkTemp(currentUser.createdAt)" class="mb-8">
      <div class="mb-8">
        <p class="text-center text-sm"><strong>Your free trial has ended.</strong><br/>
          To unlock the platform's features you have to subscribe to one of our plans.</p>
      </div>
      <div class="w-full text-end">
        <ButtonCta :stay=true content="Subscribe &rarr;" color="braun" :to="`/subscription/${id}`"/>
      </div>
    </div>
    <div v-else-if="currentUser.sub[0].userStatus.name === 'Pending'" class="mb-8">
        <p class="text-sm">Your subscription is under evaluation. You will receive an email when the process is complete.</p>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>