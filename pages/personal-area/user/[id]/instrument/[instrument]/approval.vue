<script setup lang="ts">

definePageMeta({
  layout: 'backoffice',
  middleware: ['backoffice']
})

const router = useRoute();
const userId = router.params.id;
const instrumentId = router.params.instrument;
const allUsersStore = useAllUsersStore();
const userStore = useUserStore();
const {users} = storeToRefs(allUsersStore);
const singleUser = users.value.filter(el => el.user.objectId === userId)[0];
const instrument = singleUser.instruments.filter(el => el.objectId === instrumentId)[0];
userStore.isYourTurn(instrument.process[instrument.process.length - 1].agent.objectId)
const {processTurn, isLoading} = storeToRefs(userStore);

</script>

<template>
  <div class="flex flex-col gap-4 py-16">
    <div v-if="isLoading === true">Loading...</div>
    <div v-else>
      <div class="w-full bg-white rounded shadow-md p-4 font-regular">
        <div class="pt-2 pb-4 px-4 font-medium">
          Constructor notes
        </div>
        <div >
          <textarea class="bg-menu w-full rounded h-[175px] p-4" disabled>{{processTurn ? instrument.process[instrument.process.length - 1].description : ''}}</textarea>
        </div>
      </div>

      <div class="w-full bg-white rounded shadow-md p-4 font-regular">
        <div class="pt-2 pb-4 px-4 font-medium">
          MIR notes
        </div>
        <div >
          <textarea class="bg-menu w-full rounded h-[175px] p-4" :disabled="!processTurn">{{processTurn ? '' : instrument.process[instrument.process.length - 1].description}}</textarea>
        </div>
      </div>
    </div>

    <Accordion question="Data and info" item-classes="w-full bg-white rounded shadow-md p-4">
       <table class="w-full">
         <tbody class="text-sm">

         <tr v-if="instrument.type.name === 'Violin'">
           <td class="px-6">Size</td>
           <td class="py-4">{{instrument.measurements.width}} x {{instrument.measurements.height}} x {{instrument.measurements.depth}}</td>
         </tr>
         <tr>
           <td class="px-6 w-[200px]">Varnish</td>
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
       <img v-if="instrument.media.pics.length > 0" v-for="pic in instrument.media.pics" :key="pic.name" class="h-[200px] w-[200px] object-cover rounded" :src="pic.file.url" alt="instrument-pic"/>
      <p v-else>No images were provided</p>
    </Accordion>
    <Accordion question="Video links" item-classes="w-full bg-white rounded shadow-md p-4">
      <NuxtLink v-if="instrument.media.links.length > 0" v-for="link in instrument.media.links" :key="link.name" :to="link.name">{{link.name}}</NuxtLink>
      <p v-else>No links were provided</p>
    </Accordion>
    <Accordion question="Audio files" item-classes="w-full bg-white rounded shadow-md p-4">
      <audio v-if="instrument.media.audios.length > 0" v-for="audio in instrument.media.audios" :key="audio.name" controls :src="audio.file.url"></audio>
      <p v-else>No audio files were provided</p>
    </Accordion>
  </div>
</template>

<style scoped lang="scss">

</style>