<script setup lang="ts">
const userStore = useUserStore();
const router = useRoute();
const id = router.params.id;
const [user, sub] = await userStore.getUser(id);
console.log(user, sub)
</script>

<template>
  <section class="w-[45vw] m-auto h-screen flex flex-col justify-center align-center">
    <div>
      <H2 title-italic="Profile" class="pt-8 pb-12 flex align-baseline justify-center flex-wrap" color-italic="slate-950" color-reg="slate-950"/>
    </div>
      <table class="w-full mb-8">
        <tbody class="w-full">
        <tr class="w-full" style="border-bottom: #020617 solid 1px">
          <td class="py-4 w-[25%]">Username</td>
          <td class="w-[45%]">{{user.username}}</td>
          <td class="w-[30%] text-end">
            <v-chip color="primary"><button>Change username</button></v-chip>
          </td>
        </tr>
        <tr style="border-bottom: #020617 solid 1px">
          <td class="py-4">Email</td>
          <td>{{user.email}}</td>
        </tr>
        <tr style="border-bottom: #020617 solid 1px">
          <td class="py-4">Password</td>
          <td>********</td>
          <td class="text-end">
            <v-chip color="primary"><button>Change password</button></v-chip>
          </td>
        </tr>
        <tr>
          <td></td>
          <td></td>
          <td class="py-4 text-end">
            <v-chip color="#F44336" variant="flat"><button>Delete user</button></v-chip>
          </td>
        </tr>
        </tbody>
      </table>
      <div v-if="sub.length === 0">
        <div class="mb-8">
          <p class="text-sm">Please, keep in mind that this is just a temporary profile. To unlock the platform's features you have to subscribe to one of our plans.</p>
        </div>
        <div class="w-full text-end">
          <ButtonCta content="Subscribe &rarr;" color="braun" :to="`/subscription/${id}`"/>
        </div>
      </div>

      <div v-else-if="sub[0].userStatus.name === 'Pending'" class="mb-8">
        <p class="text-sm">Your subscription is under evaluation. You will receive an email when the process is complete.</p>
      </div>


    <div v-else-if="sub[0].userStatus.name === 'Approved'">
      <div class="mb-8">
        <p class="text-sm">Congratulations! Your subscription has been accepted. You may now proceed to the payment.</p>
      </div>
      <div class="w-full text-end">
        <ButtonCta content="Go to checkout &rarr;" color="braun" :to="`/subscription/${id}`"/>
      </div>
    </div>

    <div v-else-if="sub[0].userStatus.name === 'Rejected'">
      <div class="mb-8">
        <p class="text-sm">We're sorry to inform you that your subscription has been rejected. Please contact the administration to understand what went wrong,</p>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>