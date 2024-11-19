<script setup lang="ts">

definePageMeta({
  layout: 'backoffice',
  middleware: ['backoffice']
})

const router = useRoute();
const instrumentId = router.params.instrument;
const userStore = useUserStore();
const {currentUser, userData, processTurn, isLoading} = storeToRefs(userStore);
const instrument = userData.value.instruments.filter(el => el.objectId === instrumentId)[0];
const lastAction = instrument.process[instrument.process.length - 1];
userStore.isYourTurn(lastAction.agent.objectId)

</script>

<template>
  <div class="flex flex-col gap-4 py-16">
    <div v-if="isLoading === true">Loading...</div>
    <div v-else>
      <div class="w-full bg-white rounded shadow-md p-4 font-regular flex flex-col gap-4">
        <div class="order-1">
          <div class="pt-2 pb-4 px-4 font-medium">
            Summary
          </div>
          <div class="bg-menu w-full rounded p-4">
            <p :class="`${lastAction.action.name !== 'Creation' ? 'mb-4' : ''}`">{{lastAction.action.name === 'Creation' && lastAction.agent.objectId !== currentUser.id
                                                      ? lastAction.agent.company ?? lastAction.agent.name + " " + lastAction.agent.lastname + ' has ' + lastAction.action.description
                                                        : lastAction.action.name === 'Creation' && lastAction.agent.objectId === currentUser.id
                                                        ? 'You have ' + lastAction.action.description
                                                          : lastAction.action.name === 'Edit Request' && lastAction.agent.objectId === currentUser.id
                                                              ?  'You have ' + lastAction.action.description + ':'
                                                              : lastAction.action.name === 'Edit Request' && lastAction.agent.objectId !== currentUser.id
                                                                  ? lastAction.agent.company ?? lastAction.agent.name + " " + lastAction.agent.lastname + ' has ' + lastAction.action.description + ':'
                                                                  : 'There is something to do with this instrument'}}</p>
            <div v-if="lastAction.action.name === 'Edit Request' || lastAction.action.name === 'Update + Request'" class="bg-slate-50 w-full rounded p-4 flex gap-2 align-center">
              <Message/>
              {{lastAction.request}}
            </div>
            <div v-if="lastAction.action.name !== 'Edit Request' && lastAction.action.name !== 'Creation' && lastAction.action.name !== 'Approval'" class="bg-slate-50 w-full rounded p-4 flex gap-2 align-center">
              <Message/>
              {{lastAction.updates}}
            </div>
          </div>
        </div>
      </div>
    </div>

    <Accordion question="Data and info" item-classes="w-full bg-white rounded shadow-md p-4">
       <table class="w-full">
         <tbody class="text-sm">

         <tr>
           <td class="px-6 w-[200px]">Name</td>
           <td class="py-4">{{instrument.name}}</td>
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
     </Accordion>
    <Accordion question="Images" item-classes="w-full bg-white rounded shadow-md p-4">
      <div class="flex flex-wrap gap-4">
        <div class="flex flex-col gap-2" v-if="instrument.media.pics.length > 0" v-for="pic in instrument.media.pics" :key="pic.name">
          <img  class="h-[200px] w-[200px] object-cover rounded" :src="pic.file.url" alt="instrument-pic"/>
          <p class="w-[200px]">{{pic.name}}</p>
        </div>
        <p v-else>No images were provided</p>
      </div>
    </Accordion>
    <Accordion question="Video links" item-classes="w-full bg-white rounded shadow-md p-4">
      <NuxtLink v-if="instrument.media.links.length > 0" v-for="link in instrument.media.links" :key="link.name" :to="link.name">{{link.name}}</NuxtLink>
      <p v-else>No links were provided</p>
    </Accordion>
    <Accordion question="Audio files" item-classes="w-full bg-white rounded shadow-md p-4">
      <div class="flex gap-4 align-center" v-if="instrument.media.audios.length > 0" v-for="audio in instrument.media.audios" :key="audio.name">
        <audio controls :src="audio.file.url"></audio>
        <p>{{ audio.name }}</p>
      </div>
      <p v-else>No audio files were provided</p>
    </Accordion>

    <div v-if="processTurn" class="w-full bg-white rounded shadow-md p-4 font-regular flex flex-col gap-4">
      <div class="pt-2 pb-4 px-4 font-medium">
        Your notes
      </div>
      <div>
        <textarea class="bg-menu w-full rounded h-[175px] p-4"></textarea>
      </div>
    </div>
    <div>
      <button>Send edit request</button>
      <button>Approve instrument</button>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>