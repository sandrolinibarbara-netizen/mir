<script setup lang="ts">

import {navigate} from "@/composables/navigate";

definePageMeta({
  layout: 'backoffice',
})

const router = useRoute();
const userId = router.params.id;
const instrumentId = router.params.instrument;

const allUsersStore = useAllUsersStore();
const {users} = storeToRefs(allUsersStore);
const userStore = useUserStore();
const {currentUser, processTurn, isLoading} = storeToRefs(userStore);

if(currentUser.value.role !== 'Admin') {
  navigate('/permission-denied');
}

const singleUser = users.value.filter(el => el.user.objectId === userId)[0];
const instrument = singleUser.instruments.filter(el => el.objectId === instrumentId)[0];
const lastAction = instrument.process[instrument.process.length - 1];
userStore.isYourTurn(instrument.process[instrument.process.length - 1].agent.objectId)
const showFullPicModal = ref(false);
const carouselIndex = ref(0);
const carouselImage = ref({src:'/', alt:''})

const request = ref('');
const showRequestModal = ref(false);
const showApprovalModal = ref(false);
const sendingRequest = ref('');
const sendingApproval = ref('');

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

async function sendRequest() {
  sendingRequest.value = 'sending';
  await userStore.editRequest(instrumentId, instrument.name, request.value, userId)
  sendingRequest.value = 'sent';
}

async function sendApproval() {
  sendingApproval.value = 'sending';
  await userStore.approveInstrument(userId, instrumentId, instrument.name)
  sendingApproval.value = 'sent';
}

function toggleModalPic(i:number) {
  carouselIndex.value = i;
  carouselImage.value.alt = instrument.media.pics[carouselIndex.value].name;
  carouselImage.value.src = instrument.media.pics[carouselIndex.value].file.url;
  showFullPicModal.value = true;
}

function changeIndex(step:'previous'|'next') {
  if(step === 'previous') {
    carouselIndex.value--;
    if(carouselIndex.value < 0) {
      carouselIndex.value = instrument.media.pics.length - 1
    }
  } else {
    carouselIndex.value++;
    if(carouselIndex.value > instrument.media.pics.length - 1) {
      carouselIndex.value = 0
    }
  }
  carouselImage.value.alt = instrument.media.pics[carouselIndex.value].name;
  carouselImage.value.src = instrument.media.pics[carouselIndex.value].file.url;
}

function closeModal() {
  showFullPicModal.value = false;
}

function downloadPic(picName:string, url:string) {
  fetch(url)
      .then(res => res.blob())
      .then(blob => {
        const file = new File([blob], picName, {type: blob.type});
        const fileUrl = URL.createObjectURL(file);
        const link = document.createElement('a');
        link.href = fileUrl;
        link.setAttribute('download', 'download');
        link.download = picName;
        link.click();
        link.remove();
      })
}

</script>

<template>
  <div class="flex flex-col gap-4 py-16 relative">
    <div v-if="isLoading === true">Loading...</div>
    <div v-else>
      <div class="w-full mb-4">
        <BackButton content="Back" background="bg-transparent" :back="true"/>
      </div>
      <div class="w-full bg-white rounded shadow-md p-4 font-regular flex flex-col gap-4">
        <div class="order-1">
          <div class="pt-2 pb-4 px-4 font-medium">
            Approval process current state
          </div>
          <div class="bg-menu w-full rounded p-4">

            <p v-if="lastAction.actions[0].action.name === 'Creation'">
              {{lastAction.actions[0].action.name === 'Creation' && lastAction.agent.objectId !== currentUser.id
                ? `${lastAction.agent.company ?? lastAction.agent.name + " " + lastAction.agent.lastname} has ${lastAction.actions[0].action.description}`
                : lastAction.actions[0].action.name === 'Creation' && lastAction.agent.objectId === currentUser.id
                    ? 'You have ' + lastAction.actions[0].action.description
                    : 'The instrument has been submitted'}}
            </p>
            <p v-else-if="lastAction.actions[0].action.name === 'Approval'">
              {{lastAction.actions[0].action.name === 'Approval' && lastAction.agent.objectId !== currentUser.id
                ? `${lastAction.agent.company ?? lastAction.agent.name + " " + lastAction.agent.lastname} has ${lastAction.actions[0].action.description}`
                : lastAction.actions[0].action.name === 'Approval' && lastAction.agent.objectId === currentUser.id
                    ? 'You have ' + lastAction.actions[0].action.description
                    : 'The instrument has been approved'}}
            </p>
            <p v-else class="mb-4">
              {{lastAction.agent.objectId === currentUser.id ? 'You have ' : lastAction.agent.company ?? lastAction.agent.name + " " + lastAction.agent.lastname + ' has '}}{{operationSummary(lastAction.actions)}}
            </p>
            <div v-if="lastAction.actions[0].action.name !== 'Creation' && lastAction.actions[0].action.name !== 'Approval'" class="bg-slate-50 w-full rounded p-4 flex flex-col gap-2">
              <p class="flex gap-2 align-center text-start" v-for="action in lastAction.actions" :key="action.updates ?? action.request">
                <span class="w-8">
                  <Message v-if="action.request" class="w-8"/>
                  <Update v-else class="w-8"/>
                </span>
                {{action.updates ?? action.request}}
              </p>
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
            <td class="px-6">Info</td>
            <td class="py-4 pr-6">{{instrument.description}}</td>
          </tr>
          </tbody>
        </table>
      </Accordion>
      <Accordion question="Images" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
        <div class="flex flex-wrap gap-4">
          <div class="flex flex-col gap-2" v-if="instrument.media.pics.length > 0" v-for="(pic, i) in instrument.media.pics" :key="pic.name">
            <div class="relative">
              <span class="absolute top-0 right-0 mt-2 mr-2 flex gap-2">
                <button class="bg-slate-50 rounded p-1" :value="`pic-${i}`" @click="toggleModalPic(i)">
                  <View/>
                </button>
                <button class="bg-slate-50 rounded p-1" @click="downloadPic(pic.name, pic.file.url)">
                  <Download/>
                </button>
              </span>
              <img  class="h-[200px] w-[200px] object-cover rounded" :src="pic.file.url" alt="instrument-pic"/>
            </div>
            <p class="w-[200px]">{{pic.name}}</p>
          </div>
          <p v-else>No images were provided</p>
          <div id="modal-request" :class="`${showFullPicModal ? '' : 'hidden'} w-full h-full flex align-center justify-center fixed top-0 left-0 bg-slate-800/50`">
            <div class="rounded bg-white shadow-lg max-w-[80vw] max-h-[80vh] overflow-auto relative" id="div-img" style="border: solid 12px #FFFFFF; border-radius: 8px">
              <div class="fixed top-10 right-[8.5vw] rounded-full bg-slate-50 p-1 cursor-pointer" @click="closeModal">
                <Close class="w-6 h-6"/>
              </div>
              <div class="fixed w-[90vw] flex justify-between align-center" style="transform: translate(-50%, -50%); top: 50%; left: 50%">
                <div class="rounded-full bg-slate-50 p-1 cursor-pointer" @click="changeIndex('previous')">
                  <Left class="w-6 h-6"/>
                </div>
                <div class="rounded-full bg-slate-50 p-1 cursor-pointer" @click="changeIndex('next')">
                  <Right class="w-6 h-6"/>
                </div>
              </div>
              <img id="img-preview" :src="carouselImage.src" :alt="carouselImage.alt" class="rounded"/>
            </div>
          </div>
        </div>
      </Accordion>
      <Accordion question="Video links" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
        <div class="flex flex-col gap-2">
          <NuxtLink v-if="instrument.media.links.length > 0" v-for="link in instrument.media.links" :key="link.name" :to="link.name">
            {{link.display}}
          </NuxtLink>
          <p v-else>No links were provided</p>
        </div>
      </Accordion>
      <Accordion question="Audio files" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
        <div class="flex gap-4 align-center" v-if="instrument.media.audios.length > 0" v-for="audio in instrument.media.audios" :key="audio.name">
          <audio controls :src="audio.file.url"></audio>
        </div>
        <p v-else>No audio files were provided</p>
      </Accordion>
    </div>
    <div v-if="isLoading === true">Loading...</div>
    <div v-else-if="processTurn" class="w-full bg-white rounded shadow-md p-4 font-regular flex flex-col gap-4">
      <div class="pt-2 pb-4 px-4 font-medium">
        What do you want to do next?
      </div>
      <Accordion question="Make an edit request" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="rounded">

        <textarea placeholder="If there is something that the constructor has to change, let him know" v-model="request" class="bg-menu w-full rounded h-[175px] p-4" :disabled="sendingRequest === 'sent' || sendingApproval === 'sent'"></textarea>
        <div class="w-full text-end mt-2">
          <button :class="`px-2 py-1 ${sendingRequest === 'sent' || sendingApproval === 'sent' ? 'text-slate-400' : 'text-sky-600'} rounded`" @click="toggleModal('request')" :style="sendingRequest === 'sent' || sendingApproval === 'sent' ? 'border: solid #94a3b8 1px' : 'border: solid #0284c7 1px'" :disabled="sendingRequest === 'sent' || sendingApproval === 'sent'">Send edit request</button>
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
      </Accordion>

      <Accordion question="Approve instrument" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="rounded">
        <div class="bg-menu w-full rounded p-4">
          <p>If all of the instrument info and media are correct and optimal, you may proceed with the instrument approval. This operation cannot be undone.</p>
        </div>
        <div class="w-full text-end mt-4">
          <button :class="`px-2 py-1 ${request !== '' || sendingRequest === 'sent' || sendingApproval === 'sent' ? 'text-slate-400' : 'text-green-600'} rounded`" @click="toggleModal('approval')" :style="request !== '' || sendingRequest === 'sent' || sendingApproval === 'sent' ? 'border: solid #94a3b8 1px' : 'border: solid #16a34a 1px'" :disabled="request !== '' || sendingRequest === 'sent' || sendingApproval === 'sent'">Approve instrument</button>
        </div>
        <div id="modal-approval" :class="`${showApprovalModal ? '' : 'hidden'} w-full h-full flex align-center justify-center fixed top-0 left-0 bg-slate-800/50`">
          <div class="rounded bg-white shadow-lg p-8 w-[500px]">
            <div v-if="sendingApproval === ''">
              <p class="mb-6">Are you sure to approve this instrument? This operation cannot be undone.</p>
              <div class="w-full flex align-center justify-center gap-4">
                <button class="px-2 py-1 bg-green-600 rounded text-white" @click="sendApproval" >Yes</button>
                <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="toggleModal('approval')">No</button>
              </div>
            </div>
            <div v-else-if="sendingApproval === 'sending'">
              <p class="mb-6">The instrument is being approved...</p>
              <div class="w-full flex align-center justify-center gap-4">
                <v-progress-circular size="18" indeterminate="disable-shrink"></v-progress-circular>
              </div>
            </div>
            <div v-else>
              <div class="w-full flex flex-col align-center justify-center gap-4">
                <p class="mb-2">The instrument has been approved!</p>
                <div class="w-full flex align-center justify-center gap-4">
                  <button class="px-2 py-1 bg-green-600 rounded text-white" @click="toggleModal('approval')">Ok</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Accordion>

    </div>
  </div>
</template>

<style scoped lang="scss">
#div-img img {
  width: auto;
  height: auto;
  max-width: fit-content;
}

/* width */
::-webkit-scrollbar {
  height: 7px;
  width: 7px;
}

/* Track */
::-webkit-scrollbar-track {
  border-radius: 10px;
}

/* Handle */
::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}

/* Handle on hover */
::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>