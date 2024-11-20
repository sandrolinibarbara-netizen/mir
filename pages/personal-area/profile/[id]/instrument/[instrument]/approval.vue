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

const links = [];
instrument.media.links.forEach(el => {
  links.push(el.name)
})

const violin = ref({
  name: instrument.name,
  yearOfConstruction: instrument.yearOfConstruction,
  bottom: instrument.bottom,
  strips: instrument.strips,
  board: instrument.board,
  measurements: instrument.measurements.width + 'x' + instrument.measurements.height + 'x' + instrument.measurements.depth,
  topWidth: instrument.topWidth,
  centralWidth: instrument.centralWidth,
  bottomWidth: instrument.bottomWidth,
  tag: instrument.tag,
  fork: instrument.fork,
  bridge: instrument.bridge,
  varnish: instrument.varnish,
  description: instrument.description,
});
const electricGuitar = ref({
  name: instrument.name,
  yearOfConstruction: instrument.yearOfConstruction,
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
  description: instrument.description,
});

const media = ref({
  instrumentPics: instrument.media.pics,
  instrumentLinks: links,
  instrumentAudios: instrument.media.audios,
})

const blobImageUrls = ref({});
const blobAudioUrls = ref({});

const request = ref('');
const showRequestModal = ref(false);
const sendingRequest = ref('');

function sendRequest() {
  sendingRequest.value = 'sending';
  const updatedValues = [];
  const updatedLinks = [];
  const updatedPics = [];
  const updatedAudios = [];
  setTimeout(function () {

    const violinMap = new Map(Object.entries(violin.value));
    for (let [key, value] of violinMap.entries()) {
      let originalValue;
      if(key === 'measurements'){
        originalValue = instrument[key].width + 'x' + instrument[key].height + 'x' + instrument[key].depth
      } else {
        originalValue = instrument[key]
      }
      if(originalValue !== value) {
        let updatedValue;
        if(key === 'measurements'){
          const sizesArr = value.split("x");
          updatedValue = {width: sizesArr[0], height: sizesArr[1], depth: sizesArr[2]}
        } else {
          updatedValue = value;
        }
        updatedValues.push({
          column: key,
          value: updatedValue
        })
      }
    }
    console.log(instrumentId, updatedValues);

    for(let i = 0; i < media.value.instrumentLinks.length; i++) {
      console.log(media.value.instrumentLinks[i], instrument.media.links[i].name)
      if(media.value.instrumentLinks[i] !== instrument.media.links[i].name) {
        updatedLinks.push({
          oldObjectId: instrument.media.links[i].objectId,
          oldLink: instrument.media.links[i].name,
          newLink: media.value.instrumentLinks[i]
        })
      }
    }
    console.log(instrumentId, updatedLinks);

    for(let i = 0; i < media.value.instrumentPics.length; i++) {
      if(media.value.instrumentPics[i].oldObjectId) {
        updatedPics.push(media.value.instrumentPics[i])
      }
    }
    console.log(instrumentId, updatedPics);

    for(let i = 0; i < media.value.instrumentAudios.length; i++) {
      if(media.value.instrumentAudios[i].oldObjectId) {
        updatedAudios.push(media.value.instrumentAudios[i])
      }
    }
    console.log(instrumentId, updatedAudios);

    sendingRequest.value = '';
  }, 1000);
}

function updatePic(e) {
  const [file] = e.target.files;

  const picsFilesPosition = Number(e.target.id.split('-')[1]);
  blobImageUrls.value[picsFilesPosition] = URL.createObjectURL(file);
  media.value.instrumentPics[picsFilesPosition] = {
    oldObjectId: media.value.instrumentPics[picsFilesPosition].objectId,
    oldName: media.value.instrumentPics[picsFilesPosition].name,
    file: file
  };
}

function updateAudio(e) {
  const [file] = e.target.files;

  const audioFilesPosition = Number(e.target.id.split('-')[1]);
  blobAudioUrls.value[audioFilesPosition] = URL.createObjectURL(file);
  media.value.instrumentAudios[audioFilesPosition] = {
    oldObjectId: media.value.instrumentAudios[audioFilesPosition].objectId,
    oldName: media.value.instrumentAudios[audioFilesPosition].name,
    file: file
  };
}

function toggleModal(modal:string) {
  switch(modal) {
    case 'request':
      showRequestModal.value = !showRequestModal.value;
      break;
    case 'approval':
      showApprovalModal.value = !showApprovalModal.value;
      break;
  }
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
              <td class="py-3"><input type="number" class="bg-slate-50 p-1 rounded w-full" v-model="violin.yearOfConstruction"/></td>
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
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.topWidth"/></td>
            </tr>
            <tr>
              <td class="px-6">Central width</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.centralWidth"/></td>
            </tr>
            <tr>
              <td class="px-6">Bottom width</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.bottomWidth"/></td>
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
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.bridge"/></td>
            </tr>
            <tr>
              <td class="px-6">Bio</td>
              <td class="py-3 pr-6"><textarea class="bg-slate-50 p-1 rounded w-full" v-model="violin.description"/></td>
            </tr>
          </tbody>
          <tbody v-if="instrument.type.name === 'Electric Guitar'" class="text-sm">
          <tr>
            <td class="px-6 w-[200px]">Name</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.name"/></td>
          </tr>
          <tr>
            <td class="px-6">Year</td>
            <td class="py-3"><input type="number" class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.yearOfConstruction"/></td>
          </tr>
          <tr>
            <td class="px-6">Varnish</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.varnish"/></td>
          </tr>
          <tr>
            <td class="px-6">Board</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.board"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Paletta</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.paletta"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Manico</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.manico"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Meccaniche</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.mech"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Binding</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.binding"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Battipenna</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.battipenna"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Cordiera</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.cordiera"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Corde</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.corde"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Pick up</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.pickup"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Tastiera</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.tastiera"/></td>
          </tr>
          <tr>
            <td class="px-6">Fork</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.fork"/></td>
          </tr>
          <tr>
            <td class="px-6">Bio</td>
            <td class="py-3 pr-6"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.description"/></td>
          </tr>
          </tbody>
        </table>
      </Accordion>
      <Accordion question="Images" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
        <div class="flex flex-wrap gap-4">
          <div class="flex flex-col gap-2" v-if="media.instrumentPics.length > 0" v-for="(pic, i) in media.instrumentPics" :key="pic.name">
            <label :for="`pic-${i}`" :id="`label-pic-${i}`" class="w-[200px] h-[200px] flex flex-col align-center justify-center label inline-block rounded cursor-pointer flex flex-col align-center">
              <img :id="`preview-pic-${i}`" class="rounded w-[200px] h-[200px] object-cover" :alt="pic.name" :src="pic.file?.url ?? blobImageUrls[i]"/>
            </label>
            <input :id="`pic-${i}`" type="file" @change="updatePic"/>
            <p :id="`name-pic-${i}`" class="max-w-[200px] break-all">{{pic.name ?? pic.file.name}}</p>
          </div>
          <p v-else>No images were provided</p>
        </div>
      </Accordion>
      <Accordion question="Video links" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
        <ul class="flex flex-col w-full gap-2">
          <li v-if="media.instrumentLinks.length > 0" v-for="(link, i) in media.instrumentLinks" :key="link.objectId"><input class="p-1 bg-slate-50 rounded w-full" v-model="media.instrumentLinks[i]"/></li>
          <li v-else>No links were provided</li>
        </ul>
      </Accordion>
      <Accordion question="Audio files" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
        <ul class="flex flex-col gap-4">
          <li class="flex gap-4 align-center" v-if="media.instrumentAudios.length > 0" v-for="(audio, i) in media.instrumentAudios" :key="audio.name">
            <audio controls :src="audio.file?.url ?? blobAudioUrls[i]"></audio>
            <p>{{ audio.name ?? audio.file.name}}</p>
            <label :for="`audio-${i}`" :id="`label-audio-${i}`" class="flex flex-col align-center justify-center label inline-block rounded cursor-pointer flex flex-col align-center">
              <Update />
            </label>
            <input class="bg-sky-600 w-12 h-12" :id="`audio-${i}`" type="file" @change="updateAudio"/>
          </li>
          <li v-else>No audio files were provided</li>
        </ul>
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