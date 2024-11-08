<script setup lang="ts">
definePageMeta({
  layout: 'backoffice',
  middleware: ['backoffice']
})

const router = useRoute();
const id = router.params.instrument;
console.log(id)

const userStore = useUserStore();
const {userData} = storeToRefs(userStore);
const tab = ref();

const status = ['Approved', 'Published', 'Pending', 'ActionRequested']

const instrument = userData.value.instruments.filter(el => el.objectId === id)[0]

</script>

<template>
  <div class="flex flex-col gap-4 py-16">
    <h3 class="font-regular text-3xl pb-4 pl-2">INSTRUMENT PROFILE</h3>
    <v-card class="w-full px-8 py-8 font-regular">
      <div class="flex gap-4">
        <div class="bg-grei w-24 h-24 rounded"></div>
        <div>
          <h4 class="font-bold pt-2">{{instrument.name}}</h4>
          <p class="text-sm">{{userData.user.company ?? userData.user.name + " " + userData.user.lastname}}</p>
        </div>
      </div>
      <v-tabs
          v-model="tab"
          align-tabs="start"
          class="mt-4"
      >
        <v-tab :value="1">Data</v-tab>
        <v-tab :value="2">Approval</v-tab>
      </v-tabs>
    </v-card>
    <div class="flex gap-4">

      <v-card title="Status" class="w-1/3 h-[150px]">
        <v-select :items="status" v-model="instrument.status.name" class="w-[90%] mx-auto" :disabled="true">
        </v-select>
      </v-card>

      <v-tabs-window v-model="tab" class="w-2/3">
        <v-tabs-window-item :value=1>
          <v-card title="Instrument info" >
            <table class="w-full">
              <tbody class="text-sm">
              <tr>
                <td class="px-6 min-w-[150px]">Picture</td>
                <td><div class="h-12 w-12 bg-grei rounded"></div></td>
              </tr>
              <tr>
                <td class="px-6">Audio Files</td>
                <td class="flex gap-2 py-4"><div class="h-12 w-12 bg-grei rounded"></div> <div class="h-12 w-12 bg-grei rounded"></div></td>
              </tr>
              <tr v-if="instrument.type.name === 'Violin'">
                <td class="px-6">Size</td>
                <td class="py-4">{{instrument.measurements.width}} x {{instrument.measurements.height}} x {{instrument.measurements.depth}}</td>
              </tr>
              <tr>
                <td class="px-6">Varnish</td>
                <td class="py-4">{{instrument.varnish}}</td>
              </tr>
              <tr>
                <td class="px-6">Board</td>
                <td class="py-4">{{instrument.board}}</td>
              </tr>
              <tr v-if="instrument.type.name === 'Electric Guitar'">
                <td class="px-6">Paletta</td>
                <td class="py-4">{{instrument.paletta}}</td>
              </tr>
              <tr v-if="instrument.type.name === 'Electric Guitar'">
                <td class="px-6">Manico</td>
                <td class="py-4">{{instrument.manico}}</td>
              </tr>
              <tr v-if="instrument.type.name === 'Electric Guitar'">
                <td class="px-6">Meccaniche</td>
                <td class="py-4">{{instrument.mech}}</td>
              </tr>
              <tr v-if="instrument.type.name === 'Electric Guitar'">
                <td class="px-6">Binding</td>
                <td class="py-4">{{instrument.binding}}</td>
              </tr>
              <tr v-if="instrument.type.name === 'Electric Guitar'">
                <td class="px-6">Battipenna</td>
                <td class="py-4">{{instrument.battipenna}}</td>
              </tr>
              <tr v-if="instrument.type.name === 'Electric Guitar'">
                <td class="px-6">Cordiera</td>
                <td class="py-4">{{instrument.cordiera}}</td>
              </tr>
              <tr v-if="instrument.type.name === 'Electric Guitar'">
                <td class="px-6">Corde</td>
                <td class="py-4">{{instrument.corde}}</td>
              </tr>
              <tr v-if="instrument.type.name === 'Electric Guitar'">
                <td class="px-6">Pick up</td>
                <td class="py-4">{{instrument.pickUp}}</td>
              </tr>
              <tr v-if="instrument.type.name === 'Electric Guitar'">
                <td class="px-6">Tastiera</td>
                <td class="py-4">{{instrument.tastiera}}</td>
              </tr>
              <tr v-if="instrument.type.name === 'Violin'">
                <td class="px-6">Bottom</td>
                <td class="py-4">{{instrument.bottom}}</td>
              </tr>
              <tr v-if="instrument.type.name === 'Violin'">
                <td class="px-6">Strips</td>
                <td class="py-4">{{instrument.strips}}</td>
              </tr>
              <tr v-if="instrument.type.name === 'Violin'">
                <td class="px-6">Top width</td>
                <td class="py-4">{{instrument.topWidth}}</td>
              </tr>
              <tr v-if="instrument.type.name === 'Violin'">
                <td class="px-6">Central width</td>
                <td class="py-4">{{instrument.centralWidth}}</td>
              </tr>
              <tr v-if="instrument.type.name === 'Violin'">
                <td class="px-6">Bottom width</td>
                <td class="py-4">{{instrument.bottomWidth}}</td>
              </tr>
              <tr v-if="instrument.type.name === 'Violin'">
                <td class="px-6">Tag</td>
                <td class="py-4">{{instrument.tag}}</td>
              </tr>
              <tr>
                <td class="px-6">Fork</td>
                <td class="py-4">{{instrument.fork}}</td>
              </tr>
              <tr v-if="instrument.type.name === 'Violin'">
                <td class="px-6">Bridge</td>
                <td class="py-4">{{instrument.bridge}}</td>
              </tr>
              <tr>
                <td class="px-6">Bio</td>
                <td class="py-4 pr-6">{{instrument.description}}</td>
              </tr>
              </tbody>
            </table>
          </v-card>
        </v-tabs-window-item>

        <v-tabs-window-item :value=2>
          <v-card title="Approval process">

          </v-card>
        </v-tabs-window-item>
      </v-tabs-window>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>