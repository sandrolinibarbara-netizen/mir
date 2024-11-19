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
userStore.isYourTurn(lastAction.agent.objectId);

const violin = ref({
  name: instrument.name,
  year: instrument.yearOfConstruction,
  bottom: instrument.bottom,
  strips: instrument.strips,
  board: instrument.board,
  measurements: instrument.measurements.width + 'x' + instrument.measurements.height + 'x' + instrument.measurements.depth,
  'top-width': instrument.topWidth,
  'central-width': instrument.centralWidth,
  'bottom-width': instrument.bottomWidth,
  tag: instrument.tag,
  fork: instrument.fork,
  bridge: instrument.bridge,
  varnish: instrument.varnish,
  bio: instrument.description,
  instrumentPics: [],
  instrumentLinks: [],
  instrumentAudios: [],
});
const electricGuitar = ref({
  name: instrument.name,
  year: instrument.yearOfConstruction,
  paletta: instrument.paletta,
  manico: instrument.manico,
  board: instrument.board,
  mech: instrument.mech,
  binding: instrument.binding,
  battipenna: instrument.battipenna,
  cordiera: instrument.cordiera,
  corde: instrument.corde,
  fork: instrument.fork,
  pickup: instrument.pickUp,
  tastiera: instrument.tastiera,
  varnish: instrument.varnish,
  bio: instrument.description,
  instrumentPics: [],
  instrumentLinks: [],
  instrumentAudios: [],
  type: ''
});

const request = ref('');
const showRequestModal = ref(false);
const sendingRequest = ref('');

function sendRequest() {
  sendingRequest.value = 'sending';
  setTimeout(function () {
    console.log(request.value);
    sendingRequest.value = 'sent';
  }, 1000);
}

</script>

<template>
  <div class="flex flex-col gap-4 py-16">
    <div v-if="isLoading === true">Loading...</div>
    <div v-else>
      <div class="w-full bg-white rounded shadow-md p-4 font-regular flex flex-col gap-4">
        <div class="order-1">
          <div class="pt-2 pb-4 px-4 font-medium">
            Approval process current state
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

    <div class="w-full bg-white rounded shadow-md p-4 font-regular flex flex-col gap-4">
      <div class="pt-2 pb-4 px-4 font-medium">
        Instrument info and media
      </div>
      <Accordion question="Data" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
        <table class="w-full">
          <tbody v-if="instrument.type.name === 'Violin'" class="text-sm">
            <tr>
              <td class="px-6 w-[200px]">Name</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.name"/></td>
            </tr>
            <tr>
              <td class="px-6">Year</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.year"/></td>
            </tr>

            <tr>
              <td class="px-6">Size</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.measurements"/></td>
            </tr>
            <tr>
              <td class="px-6">Varnish</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.varnish"/></td>
            </tr>
            <tr>
              <td class="px-6">Board</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.board"/></td>
            </tr>
            <tr>
              <td class="px-6">Bottom</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.bottom"/></td>
            </tr>
            <tr>
              <td class="px-6">Strips</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.strips"/></td>
            </tr>
            <tr>
              <td class="px-6">Top width</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin['top-width']"/></td>
            </tr>
            <tr>
              <td class="px-6">Central width</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin['central-width']"/></td>
            </tr>
            <tr>
              <td class="px-6">Bottom width</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin['bottom-width']"/></td>
            </tr>
            <tr>
              <td class="px-6">Tag</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.tag"/></td>
            </tr>
            <tr>
              <td class="px-6">Fork</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.fork"/></td>
            </tr>
            <tr>
              <td class="px-6">Bridge</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.name"/></td>
            </tr>
            <tr>
              <td class="px-6">Bio</td>
              <td class="py-3 pr-6"><textarea class="bg-slate-50 p-1 rounded w-full" v-model="violin.bio"/></td>
            </tr>
          </tbody>
          <tbody v-if="instrument.type.name === 'Electric Guitar'" class="text-sm">
          <tr>
            <td class="px-6 w-[200px]">Name</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="instrument.name"/></td>
          </tr>
          <tr>
            <td class="px-6">Year</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="instrument.name"/></td>
          </tr>
          <tr>
            <td class="px-6">Varnish</td>
            <td class="py-3">{{instrument.varnish}}</td>
          </tr>
          <tr>
            <td class="px-6">Board</td>
            <td class="py-3">{{instrument.board}}</td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Paletta</td>
            <td class="py-3">{{instrument.paletta}}</td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Manico</td>
            <td class="py-3">{{instrument.manico}}</td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Meccaniche</td>
            <td class="py-3">{{instrument.mech}}</td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Binding</td>
            <td class="py-3">{{instrument.binding}}</td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Battipenna</td>
            <td class="py-3">{{instrument.battipenna}}</td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Cordiera</td>
            <td class="py-3">{{instrument.cordiera}}</td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Corde</td>
            <td class="py-3">{{instrument.corde}}</td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Pick up</td>
            <td class="py-3">{{instrument.pickUp}}</td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Tastiera</td>
            <td class="py-3">{{instrument.tastiera}}</td>
          </tr>
          <tr>
            <td class="px-6">Fork</td>
            <td class="py-3">{{instrument.fork}}</td>
          </tr>
          <tr>
            <td class="px-6">Bio</td>
            <td class="py-3 pr-6">{{instrument.description}}</td>
          </tr>
          </tbody>
        </table>
      </Accordion>
      <Accordion question="Images" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
        <div class="flex flex-wrap gap-4">
          <div class="flex flex-col gap-2" v-if="instrument.media.pics.length > 0" v-for="pic in instrument.media.pics" :key="pic.name">
            <img  class="h-[200px] w-[200px] object-cover rounded" :src="pic.file.url" alt="instrument-pic"/>
            <p class="w-[200px]">{{pic.name}}</p>
          </div>
          <p v-else>No images were provided</p>
        </div>
      </Accordion>
      <Accordion question="Video links" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
        <NuxtLink v-if="instrument.media.links.length > 0" v-for="link in instrument.media.links" :key="link.name" :to="link.name">{{link.name}}</NuxtLink>
        <p v-else>No links were provided</p>
      </Accordion>
      <Accordion question="Audio files" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
        <div class="flex gap-4 align-center" v-if="instrument.media.audios.length > 0" v-for="audio in instrument.media.audios" :key="audio.name">
          <audio controls :src="audio.file.url"></audio>
          <p>{{ audio.name }}</p>
        </div>
        <p v-else>No audio files were provided</p>
      </Accordion>
    </div>

    <div v-if="processTurn" class="w-full bg-white rounded shadow-md p-4 font-regular flex flex-col gap-4">
      <div class="pt-2 pb-4 px-4 font-medium">
        Did you make the changes that were requested?
      </div>
      <Accordion question="Ask MIR a question" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="rounded">

        <textarea placeholder="If you are not sure on how to proceed, or have any doubt, do not hesitate to ask" v-model="request" class="bg-menu w-full rounded h-[175px] p-4" :disabled="sendingRequest === 'sent'"></textarea>
      </Accordion>
      <div class="w-full text-end mt-2">
        <button :class="`px-2 py-1 ${sendingRequest === 'sent' ? 'text-slate-400' : 'text-sky-600'} rounded`" @click="toggleModal('request')" :style="sendingRequest === 'sent' ? 'border: solid #94a3b8 1px' : 'border: solid #0284c7 1px'" :disabled="sendingRequest === 'sent'">Send MIR your updates and/or questions</button>
      </div>
      <div id="modal-request" :class="`${showRequestModal ? '' : 'hidden'} w-full h-full flex align-center justify-center fixed top-0 left-0 bg-slate-800/50`">
        <div class="rounded bg-white shadow-lg p-8 w-[500px]">
          <div v-if="sendingRequest === ''">
            <p class="mb-6">{{request === '' ? "You didn't write any request for the constructor." : "Are you sure of your request?"}}</p>
            <p class="bg-menu rounded p-4 mb-6" v-if="request !== ''">{{request}}</p>
            <div class="w-full flex align-center justify-end gap-4">
              <button class="px-2 py-1 bg-sky-600 rounded text-white" v-if="request !== ''" @click="sendRequest" >Yes</button>
              <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="toggleModal('request')">{{request === '' ? 'Back' : 'No'}}</button>
            </div>
          </div>
          <div v-else-if="sendingRequest === 'sending'">
            <p class="mb-6">We are registering your edit request...</p>
            <div class="w-full flex align-center justify-center gap-4">
              <v-progress-circular size="18" indeterminate="disable-shrink"></v-progress-circular>
            </div>
          </div>
          <div v-else>
            <div class="w-full flex flex-col align-center justify-center gap-4">
              <p class="mb-2">Your request has been sent!</p>
              <div class="w-full flex align-center justify-center gap-4">
                <button class="px-2 py-1 bg-sky-600 rounded text-white" @click="toggleModal('request')">Ok</button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped lang="scss">

</style>