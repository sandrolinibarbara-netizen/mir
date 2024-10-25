<script setup lang="ts">
definePageMeta({
  layout: 'backoffice'
})

  const userStore = useUserStore();
  const router = useRoute();
  const id = router.params.id;
  const [data, userRole] = await userStore.getUser(id)
console.log(data)
  const companyName = computed(() => data[0].company ? data[0].company.toUpperCase() : null)
  const fullName = computed(() => data[0].name ? data[0].name.toUpperCase() + " " + data[0].lastname.toUpperCase() : null);
  const tab = ref()
</script>

<template>
  <div class="flex flex-col gap-4 py-16">
    <h3 class="font-regular text-3xl pb-4 pl-2">&lt; {{userRole[0].name.toUpperCase()}} LIST / {{companyName ?? fullName}}</h3>
    <v-card class="w-full px-8 py-8 font-regular">
      <div class="flex gap-4">
        <div class="bg-grei w-24 h-24 rounded"></div>
        <div>
          <h4 class="font-bold pt-2">{{data[0].company ?? data[0].name + " " + data[0].lastname}}</h4>
          <p class="text-sm">{{userRole[0].name}}</p>
        </div>
      </div>
      <v-tabs
          v-model="tab"
          align-tabs="start"
          class="mt-4"
      >
        <v-tab :value="1">Profile</v-tab>
        <v-tab :value="2">Instruments list</v-tab>
        <v-tab :value="3">Settings</v-tab>
        <v-tab :value="4">Subscription</v-tab>
        <v-tab :value="5">Download</v-tab>
      </v-tabs>
    </v-card>
    <div class="flex gap-4">
      <v-card title="Status" class="w-1/3 h-[200px]">

      </v-card>
      <v-tabs-window v-model="tab" class="w-2/3">
        <v-tabs-window-item :value=1>
          <v-card title="Info" >
            <table class="w-full">
              <tbody class="text-sm">
                <tr>
                  <td class="px-6">Picture</td>
                  <td><div class="h-12 w-12 bg-grei rounded"></div></td>
                </tr>
                <tr>
                  <td class="px-6">ID Card</td>
                  <td class="flex gap-2 py-4"><div class="h-12 w-12 bg-grei rounded"></div> <div class="h-12 w-12 bg-grei rounded"></div></td>
                </tr>
                <tr>
                  <td class="px-6">Subscription</td>
                  <td class="py-4">{{userRole[0].name}}</td>
                </tr>
                <tr>
                  <td class="px-6">Name</td>
                  <td class="py-4">{{data[0].company ?? data[0].name + " " + data[0].lastname}}</td>
                </tr>
                <tr>
                  <td class="px-6">Email</td>
                  <td class="py-4">{{data[0].contactMail}}</td>
                </tr>
                <tr>
                  <td class="px-6">City</td>
                  <td class="py-4">{{data[0].city}}</td>
                </tr>
                <tr>
                  <td class="px-6">Country</td>
                  <td class="py-4">{{data[0].country}}</td>
                </tr>
                <tr>
                  <td class="px-6">Phone</td>
                  <td class="py-4">{{data[0].phone}}</td>
                </tr>
              </tbody>
            </table>
          </v-card>
        </v-tabs-window-item>

        <v-tabs-window-item :value=2>
          <v-card title="Instruments list">

          </v-card>
        </v-tabs-window-item>

        <v-tabs-window-item :value=3>
          <v-card title="Settings" >

          </v-card>
        </v-tabs-window-item>

        <v-tabs-window-item :value=4>
          <v-card title="Subscription">

          </v-card>
        </v-tabs-window-item>
        <v-tabs-window-item :value=5>
          <v-card title="Download">

          </v-card>
        </v-tabs-window-item>
      </v-tabs-window>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>