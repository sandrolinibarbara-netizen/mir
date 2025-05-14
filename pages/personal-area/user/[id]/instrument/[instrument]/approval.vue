<script setup lang="ts">
import Slideshow from "@/components/Slideshow.vue";
import {dbColumnFormat} from "@/composables/stringModders";

definePageMeta({
  layout: 'backoffice',
  middleware: 'admin'
})

const router = useRoute();
const userId = router.params.id;
const instrumentId = router.params.instrument;

const allUsersStore = useAllUsersStore();
const {users} = storeToRefs(allUsersStore);
const userStore = useUserStore();
const {currentUser, processTurn, isLoading} = storeToRefs(userStore);

const singleUser = users.value.active.infos.filter(el => el.userInfo.objectId === userId)[0];
const instrument = singleUser.userInfo.instruments.filter(el => el.objectId === instrumentId)[0];

const instrumentMap = new Map(Object.entries(instrument));
instrumentMap.delete('name');
instrumentMap.delete('ACL');
instrumentMap.delete('info');
if(instrumentMap.has('year')) {
  instrumentMap.delete('year')
}
if(instrumentMap.has('yearOfConstruction')) {
  instrumentMap.delete('yearOfConstruction')
}
instrumentMap.delete('createdAt');
instrumentMap.delete('updatedAt');
instrumentMap.delete('type');
instrumentMap.delete('owner');
instrumentMap.delete('media');
instrumentMap.delete('objectId');
instrumentMap.delete('process');
instrumentMap.delete('previewImage');
instrumentMap.delete('status');
instrumentMap.delete('topInstrument');
instrumentMap.delete('deletionRequest');
instrumentMap.delete('deletionMessage');
instrumentMap.delete('className');

const lastAction = instrument.process[instrument.process.length - 1];
if(!lastAction.agent.name) {
  lastAction.agent.name = 'Account';
  lastAction.agent.lastname = 'Deleted';
  lastAction.agent.objectId = '000'
}
userStore.isYourTurn(lastAction.agent.objectId)
const slideshow = ref(null);
const toggleModalPic = (i:number) => {
  slideshow.value.toggleModal(i)
}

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
  <Slideshow :data=instrument.media.pics type='instrument' ref="slideshow"/>
  <div class="flex flex-col gap-4 py-16 relative">
    <div v-if="isLoading === true"><Loader/></div>
    <div v-else>
      <div class="w-full mb-4">
        <BackButton content="Back" :back="true"/>
      </div>
      <div class="w-full bg-white rounded shadow-md p-4 font-regular flex flex-col gap-4">
        <div class="order-1">
          <div class="pt-2 pb-4 px-4 font-medium">
            Approval process current state
          </div>
          <div class="bg-menu w-full rounded p-4">

            <p v-if="lastAction.actions[0].action.name === 'Creation'">
              {{lastAction.actions[0].action.name === 'Creation' && lastAction.agent.objectId !== currentUser.id
                ? `${lastAction.agent.name + " " + lastAction.agent.lastname} has ${lastAction.actions[0].action.description}`
                : lastAction.actions[0].action.name === 'Creation' && lastAction.agent.objectId === currentUser.id
                    ? 'You have ' + lastAction.actions[0].action.description
                    : 'The instrument has been submitted'}}
            </p>
            <p v-else-if="lastAction.actions[0].action.name === 'Approval'">
              {{lastAction.actions[0].action.name === 'Approval' && lastAction.agent.objectId !== currentUser.id
                ? `${lastAction.agent.name + " " + lastAction.agent.lastname} has ${lastAction.actions[0].action.description}`
                : lastAction.actions[0].action.name === 'Approval' && lastAction.agent.objectId === currentUser.id
                    ? 'You have ' + lastAction.actions[0].action.description
                    : 'The instrument has been approved'}}
            </p>
            <p v-else class="mb-4">
              {{lastAction.agent.objectId === currentUser.id ? 'You have ' : lastAction.agent.name + " " + lastAction.agent.lastname + ' has '}}{{operationSummary(lastAction.actions)}}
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
            <td class="px-6 w-[124px] min-[600px]:w-[200px]">Type</td>
            <td class="py-4">{{instrument.name}}</td>
          </tr>
          <tr>
            <td class="px-6 w-[124px] min-[600px]:w-[200px]">Year<span v-if="instrument.type.name === 'Violin' || instrument.type.name === 'Viola' || instrument.type.name === 'Cello' || instrument.type.name === 'Double Bass'"> of Construction</span></td>
            <td class="py-4">{{instrument.year ?? instrument.yearOfConstruction}}</td>
          </tr>
            <tr v-for="key in instrumentMap" :key="key[0]">
              <td class="px-6 w-[124px] min-[600px]:w-[200px]">
                {{dbColumnFormat(key[0])}}
                <span v-if="
                  ((instrument.type.name === 'Violin' || instrument.type.name === 'Viola' || instrument.type.name === 'Cello' || instrument.type.name === 'Double Bass')
                  && (key[0] !== 'name' && key[0] !== 'year-of-construction' && key[0] !== 'model' && key[0] !== 'wood' && key[0] !== 'varnish' && key[0] !== 'sound'))
                  || (instrument.type.name === 'Bow' && (key[0] === 'length-of-stick' || key[0] === 'diameter-of-the-ivory-circles' || key[0] === 'diameter-of-the-mother-of-pearl-eyes'))
                "> (mm)</span>
              </td>
              <td class="py-4">{{key[1]}}</td>
            </tr>
          <tr>
            <td class="px-6 w-[124px] min-[600px]:w-[200px]">Info</td>
            <td class="py-4">{{instrument.info}}</td>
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
            <p class="max-w-[200px] break-all">{{pic.name}}</p>
          </div>
          <p v-else>No images were provided</p>
        </div>
      </Accordion>
      <Accordion question="Video links" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
        <div class="flex flex-col gap-2">
          <NuxtLink v-if="instrument.media.links.length > 0" v-for="link in instrument.media.links" :key="link.name" :to="link.name" target="_blank">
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
    <div v-if="isLoading === true"><Loader/></div>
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