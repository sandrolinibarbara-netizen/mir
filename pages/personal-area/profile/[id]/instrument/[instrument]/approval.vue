<script setup lang="ts">
import type {UpdatedAudios, UpdatedData, UpdatedLinks, UpdatedPics, Request, DeletedMedia} from "@/composables/types";
import {Trash} from "#components";
import Slideshow from "@/components/Slideshow.vue";
import {dbColumnFormat} from "@/composables/stringModders";
import {status} from "~/composables/statusIds";
import Error from "@/pages/subscription/error.vue";

definePageMeta({
  layout: 'backoffice',
  middleware: 'user'
})

const router = useRoute();
const instrumentId = router.params.instrument as string;
const userStore = useUserStore();
const {currentUser, userData, processTurn, isLoading} = storeToRefs(userStore);
const instrument = userData.value.instruments.filter(el => el.objectId === instrumentId)[0];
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

const instrumentObj = {};
instrumentMap.forEach((value, key) => {
  instrumentObj[key] = value;
})
instrumentObj.name = instrument.name;
if(instrument.year) {
  instrumentObj.year = instrument.year;
}
if(instrument.yearOfConstruction) {
  instrumentObj.yearOfConstruction = instrument.yearOfConstruction;
}
if(instrument.info) {
  instrumentObj.info = instrument.info;
}

const instrumentRef = ref(instrumentObj);

const lastAction = instrument.process[instrument.process.length - 1];
if(!lastAction.agent.name) {
  lastAction.agent.name = 'Account';
  lastAction.agent.lastname = 'Deleted';
  lastAction.agent.objectId = '000'
}
userStore.isYourTurn(lastAction.agent.objectId);

const links = [];
instrument.media.links.forEach(el => {
  links.push({objectId: el.objectId, oldName:el.name, name:el.name, display: el.display, newFile: false});
})

const media = ref({
  instrumentPics: instrument.media.pics,
  instrumentLinks: links,
  instrumentAudios: instrument.media.audios,
})

const request = ref('');
const showRequestModal = ref(false);
const submittingUpdates = ref('');

const updatedData = ref<UpdatedData[]>([]);
const updatedLinks = ref<UpdatedLinks[]>([]);
const updatedPics = ref<UpdatedPics[]>([]);
const updatedAudios = ref<UpdatedAudios[]>([]);
const deletedMedia = ref<DeletedMedia[]>([])
const requestMessage = ref<Request>({request: request.value, actionType: status.actions.editRequest});
const operationId = ref('');
const slideshow = ref(null);
const errorMessage = ref('');
const errorLinkMessage = ref('');
const toggleModalPic = (i:number) => {
  slideshow.value.toggleModal(i)
}

async function submitUpdates() {
  submittingUpdates.value = 'sending';

  await userStore.updateInstrument(
      instrumentId,
      updatedData.value,
      updatedPics.value,
      updatedLinks.value,
      updatedAudios.value,
      deletedMedia.value,
      requestMessage.value,
      operationId.value)
  submittingUpdates.value = 'sent';
}

function updatePic(e) {
  errorMessage.value = '';
  const [file] = e.target.files;
  if(file.size > 8388608) {
    errorMessage.value = 'The images you\'re trying to upload are too big.';
    return;
  }
  const picsFilesPosition = Number(e.target.id.split('-')[1]);
  media.value.instrumentPics[picsFilesPosition] = {
    oldObjectId: media.value.instrumentPics[picsFilesPosition]?.objectId ?? undefined,
    oldObjectName: media.value.instrumentPics[picsFilesPosition]?.name ?? undefined,
    update: media.value.instrumentPics[picsFilesPosition] ? media.value.instrumentPics[picsFilesPosition].name + ' was replaced with ' + file.name : file.name + ' was added',
    newFile: !media.value.instrumentPics[picsFilesPosition],
    file: file,
    actionType: status.actions.picUpdate,
    localUrl: URL.createObjectURL(file)
  };
}

function updateMultiPic(e) {
  errorMessage.value = '';
  const input = document.getElementById('pic-' + Number(e.target.id.split('-')[1]));
  for(let file of input.files) {
    if(file.size > 8388608) {
      errorMessage.value = 'The images you\'re trying to upload are too big.';
      return;
    }
  }
  for(let i = 0; i < input.files.length; i++) {
    const file = input.files[i]
    media.value.instrumentPics.push({
      oldObjectId: undefined,
      oldObjectName: undefined,
      update: file.name + ' was added',
      newFile: true,
      file: file,
      actionType: status.actions.picUpdate,
      localUrl: URL.createObjectURL(file)
    });
  }
}

function removePic(e) {
  const picsFilesPosition = Number(e.currentTarget.value.split('-')[1]);
  if(!media.value.instrumentPics[picsFilesPosition].newFile) {
    deletedMedia.value.push({
      oldObjectId: media.value.instrumentPics[picsFilesPosition].objectId ?? media.value.instrumentPics[picsFilesPosition].oldObjectId,
      type: 'image',
      update: media.value.instrumentPics[picsFilesPosition].name ? media.value.instrumentPics[picsFilesPosition].name + ' has been deleted' : media.value.instrumentPics[picsFilesPosition].oldObjectName + ' has been deleted',
      actionType: status.actions.picUpdate
    });
  }
  media.value.instrumentPics.splice(picsFilesPosition, 1);
}

function removeAudio(e) {
  const audiosFilesPosition = Number(e.currentTarget.value.split('-')[1]);
  if(!media.value.instrumentAudios[audiosFilesPosition].newFile) {
    deletedMedia.value.push({
      oldObjectId: media.value.instrumentAudios[audiosFilesPosition].objectId ?? media.value.instrumentAudios[audiosFilesPosition].oldObjectId,
      type: 'audio',
      update: media.value.instrumentAudios[audiosFilesPosition].name ? media.value.instrumentAudios[audiosFilesPosition].name + ' has been deleted' : media.value.instrumentAudios[audiosFilesPosition].oldObjectName + ' has been deleted',
      actionType: status.actions.audioUpdate
    });
  }
  media.value.instrumentAudios.splice(audiosFilesPosition, 1);
}

function updateAudio(e) {
  const [file] = e.target.files;

  const audioFilesPosition = Number(e.target.id.split('-')[1]);
  media.value.instrumentAudios[audioFilesPosition] = {
    oldObjectId: media.value.instrumentAudios[audioFilesPosition]?.objectId ?? undefined,
    oldObjectName: media.value.instrumentAudios[audioFilesPosition]?.name ?? undefined,
    update: media.value.instrumentAudios[audioFilesPosition] ? media.value.instrumentAudios[audioFilesPosition].name + ' was replaced with ' + file.name : file.name + ' was added',
    newFile: !media.value.instrumentAudios[audioFilesPosition],
    file: file,
    actionType: status.actions.audioUpdate,
    localUrl: URL.createObjectURL(file)
  };
}

function removeLink(e) {
  const linkPosition = Number(e.currentTarget.value.split('-')[1]);
  if(!media.value.instrumentLinks[linkPosition].newFile) {
    deletedMedia.value.push({
      oldObjectId: media.value.instrumentLinks[linkPosition].objectId,
      type: 'link',
      update: media.value.instrumentLinks[linkPosition].oldName + ' has been deleted',
      actionType: status.actions.linkUpdate
    });
  }
  media.value.instrumentLinks.splice(linkPosition, 1);
}

function addLink() {
  media.value.instrumentLinks.push({objectId: undefined, oldName:'', name: '', display: '', newFile: true});
}

function toggleModal() {
  errorMessage.value = '';
  errorLinkMessage.value = '';
  for(let link of media.value.instrumentLinks) {
    if(link.display === '') {
      errorLinkMessage.value = 'All links must have a title to display.'
      return;
    }
  }
  showRequestModal.value = !showRequestModal.value;

  if(showRequestModal.value) {
    requestMessage.value.request = request.value

    const finalMap = new Map(Object.entries(instrumentRef.value));
    for (let [key, value] of finalMap.entries()) {
      let originalValue;
      if(key === 'size'){
        originalValue = instrument[key].width + 'x' + instrument[key].height + 'x' + instrument[key].depth
      } else {
        originalValue = instrument[key]
      }
      if(originalValue !== value && value !== '') {
        let updatedValue;
        if(key === 'year') {
          updatedValue = Number(value)
        } else {
          updatedValue = value;
        }
        updatedData.value.push({
          column: key,
          value: updatedValue,
          update: 'In the ' + key + ' column, "' + originalValue + '" was replaced with "' + updatedValue + '"',
          actionType: status.actions.dataUpdate
        })
      }
    }
    console.log(instrumentId, updatedData.value);

    for(let i = 0; i < media.value.instrumentLinks.length; i++) {
      if(media.value.instrumentLinks[i].name !== media.value.instrumentLinks[i].oldName || media.value.instrumentLinks[i].newFile) {
        updatedLinks.value.push({
          oldObjectId: media.value.instrumentLinks[i].objectId,
          oldObjectName: media.value.instrumentLinks[i].oldName,
          update: media.value.instrumentLinks[i].newFile ? media.value.instrumentLinks[i].name + ' was added' : media.value.instrumentLinks[i].oldName + ' was replaced with ' + media.value.instrumentLinks[i].name,
          newLink: media.value.instrumentLinks[i].name,
          newFile: media.value.instrumentLinks[i].newFile,
          newDisplay: media.value.instrumentLinks[i].display,
          actionType: status.actions.linkUpdate
        })
      }
    }
    console.log(instrumentId, updatedLinks.value);

    for(let i = 0; i < media.value.instrumentPics.length; i++) {
      if(media.value.instrumentPics[i].oldObjectId || media.value.instrumentPics[i].newFile) {
        updatedPics.value.push(media.value.instrumentPics[i])
      }
    }
    console.log(instrumentId, updatedPics.value);

    for(let i = 0; i < media.value.instrumentAudios.length; i++) {
      if(media.value.instrumentAudios[i].oldObjectId || media.value.instrumentAudios[i].newFile) {
        updatedAudios.value.push(media.value.instrumentAudios[i])
      }
    }

    operationId.value = useUUID();
  }
}

function admitsFloats(e, key) {
  if(((instrument.type.name === 'Violin' || instrument.type.name === 'Viola' || instrument.type.name === 'Cello' || instrument.type.name === 'Double Bass')
          && (key !== 'name' && key !== 'model' && key !== 'wood' && key !== 'varnish' && key !== 'sound' && key !== 'year-of-construction'))
      || (instrument.type.name === 'Bow' && (key === 'length-of-stick' || key === 'diameter-of-the-ivory-circles' || key === 'diameter-of-the-mother-of-pearl-eyes'))) {
    if(!instrumentRef.value[key]) {
      ['e', 'E', '+', '-', '.', ',', '0'].includes(e.key) && e.preventDefault();
    } else if(Number(instrumentRef.value[key].toString() + e.key) > 10000) {
      e.preventDefault();
    } else if(instrumentRef.value[key].toString().split('.').length === 2 || instrumentRef.value[key].toString().split(',').length === 2) {
      ['e', 'E', '+', '-', '.', ',', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].includes(e.key) && e.preventDefault();
    } else {
      ['e', 'E', '+', '-', ','].includes(e.key) && e.preventDefault();
    }
  }
}

function calcStep(key) {
  if(((instrument.type.name === 'Violin' || instrument.type.name === 'Viola' || instrument.type.name === 'Cello' || instrument.type.name === 'Double Bass')
          && (key !== 'name' && key !== 'model' && key !== 'wood' && key !== 'varnish' && key !== 'sound' && key !== 'year-of-construction'))
      || (instrument.type.name === 'Bow' && (key === 'length-of-stick' || key === 'diameter-of-the-ivory-circles' || key === 'diameter-of-the-mother-of-pearl-eyes'))) {
    return 0.1
  }
  return 1;
}

</script>

<template>
  <Slideshow :data=media.instrumentPics type='instrument' ref="slideshow"/>
  <div class="flex flex-col gap-4 py-16">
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
          <tr class="row flex flex-col min-[600px]:flex-row align-start">
            <td class="row-name px-3 w-[200px]">Type</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded min-[600px]:w-[35vw] min-[750px]:w-[45vw] w-[60vw]" v-model="instrumentRef.name" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Violin' || instrument.type.name === 'Viola' || instrument.type.name === 'Cello' || instrument.type.name === 'Double Bass' || instrument.type.name === 'Bow'" class="row flex flex-col min-[600px]:flex-row align-start">
            <td class="row-name px-3 w-[200px]">Year of Construction</td>
            <td class="py-3"><input disabled class="bg-slate-50 p-1 rounded min-[600px]:w-[35vw] min-[750px]:w-[45vw] w-[60vw]" v-model="instrumentRef.yearOfConstruction" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          <tr v-else class="row flex flex-col min-[600px]:flex-row align-start">
            <td class="row-name px-3 w-[200px]">Year</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded min-[600px]:w-[35vw] min-[750px]:w-[45vw] w-[60vw]" v-model="instrumentRef.year" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
            <tr v-for="key in instrumentMap" :key="key[0]" class="row flex flex-col min-[600px]:flex-row align-start">
              <td class="row-name px-3 w-[200px]">
                {{dbColumnFormat(key[0])}}
                <span v-if="
                  ((instrument.type.name === 'Violin' || instrument.type.name === 'Viola' || instrument.type.name === 'Cello' || instrument.type.name === 'Double Bass')
                  && (key[0] !== 'name' && key[0] !== 'year-of-construction' && key[0] !== 'model' && key[0] !== 'wood' && key[0] !== 'varnish' && key[0] !== 'sound'))
                  || (instrument.type.name === 'Bow' && (key[0] === 'length-of-stick' || key[0] === 'diameter-of-the-ivory-circles' || key[0] === 'diameter-of-the-mother-of-pearl-eyes'))
                "> (mm)</span>
              </td>
              <td class="py-3">
                <input v-if="((instrument.type.name === 'Violin' || instrument.type.name === 'Viola' || instrument.type.name === 'Cello' || instrument.type.name === 'Double Bass')
                  && (key[0] !== 'name' && key[0] !== 'model' && key[0] !== 'wood' && key[0] !== 'varnish' && key[0] !== 'sound'))
                  || (instrument.type.name === 'Bow' && (key[0] === 'length-of-stick' || key[0] === 'diameter-of-the-ivory-circles' || key[0] === 'diameter-of-the-mother-of-pearl-eyes' || key[0] === 'year-of-construction'))
                  || ((instrument.type.name === 'Electric Guitar' || instrument.type.name === 'Acoustic Guitar') && key[0] === 'year')"
                       :id="key[0]" type="number" class="bg-slate-50 p-1 rounded min-[600px]:w-[35vw] min-[750px]:w-[45vw] w-[60vw]"
                       v-model="instrumentRef[key[0]]" @keydown="(e) => admitsFloats(e, key[0])" :step="calcStep(key[0])"
                       @input="clearError" :disabled="submittingUpdates === 'sent' || !processTurn"/>
                <input v-else :id="key[0]" type="text" class="bg-slate-50 p-1 rounded min-[600px]:w-[35vw] min-[750px]:w-[45vw] w-[60vw]"
                       v-model="instrumentRef[key[0]]" @input="clearError" :disabled="submittingUpdates === 'sent' || !processTurn"/>
              </td>
            </tr>
          <tr class="row flex flex-col min-[600px]:flex-row align-start">
            <td class="row-name px-3 w-[200px]">Info</td>
            <td class="py-3"><textarea class="bg-slate-50 p-1 rounded min-[600px]:w-[35vw] min-[750px]:w-[45vw] w-[60vw] h-[100px]" v-model="instrumentRef['info']" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          </tbody>
        </table>
      </Accordion>
      <Accordion question="Images" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
        <div class="flex flex-wrap gap-4">
          <p class="w-full text-start text-sm px-4 py-3 border bg-red-200 border-red-500 rounded">Images must be <strong>less than 8Mb</strong>. Accepted formats: <strong>.webp, .png, .jpg</strong></p>
          <p v-if="errorMessage !== ''" class="w-full text-start text-sm px-4 py-3 border bg-red-200 border-red-500 rounded">{{errorMessage}}</p>
          <div class="flex flex-col gap-2" v-if="media.instrumentPics.length > 0" v-for="(pic, i) in media.instrumentPics" :key="pic.name">
            <label :for="`pic-${i}`" :id="`label-pic-${i}`" class="relative w-[200px] h-[200px] flex flex-col align-center justify-center label inline-block rounded cursor-pointer flex flex-col align-center">
              <img :id="`preview-pic-${i}`" class="rounded w-[200px] h-[200px] object-cover" :alt="pic.name" :src="pic.file?.url ?? pic.localUrl"/>
              <span class="absolute top-0 right-0 mt-2 mr-2 flex gap-2">
                <button class="bg-slate-50 rounded p-1" :value="`pic-${i}`" @click="toggleModalPic(i)">
                  <View/>
                </button>
                <span class="bg-slate-50 rounded p-1">
                  <Update/>
                </span>
                <button v-if="processTurn && submittingUpdates !== 'sent'" class="bg-slate-50 rounded p-1" :value="`pic-${i}`" @click="removePic">
                  <Trash/>
                </button>
              </span>
            </label>
            <input :id="`pic-${i}`" type="file" @change="updatePic" accept=".png, .jpg, .jpeg, .webp" :disabled="submittingUpdates === 'sent' || !processTurn"/>
            <p :id="`name-pic-${i}`" class="max-w-[200px] break-all">{{pic.name ?? pic.file.name}}</p>
          </div>
          <p v-else>No images were provided</p>
          <div v-if="processTurn && submittingUpdates !== 'sent'">
            <label :for="`pic-${media.instrumentPics.length}`" :id="`label-pic-${media.instrumentPics.length}`" class="w-[200px] h-[200px] flex flex-col align-center justify-center label inline-block bg-sky-200 rounded px-8 py-2 cursor-pointer flex flex-col align-center" style="border:#0ea5e9 dashed 2px">
              <Upload width="48px" height="48px"/>
              Choose a photo
            </label>
            <input :id="`pic-${media.instrumentPics.length}`" type="file" @change="updateMultiPic" accept=".png, .jpg, .jpeg, .webp" multiple/>
          </div>
        </div>
      </Accordion>
      <Accordion question="Video links" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
        <ul class="flex flex-col w-full gap-8 list">
          <li v-if="media.instrumentLinks.length > 0" v-for="(link, i) in media.instrumentLinks" :key="`input-link-${i}`" class="flex align-center justify-between">
              <div class="flex flex-col min-[640px]:flex-row gap-2 w-full">
                <div class="w-full min-[640px]:w-2/4">
                  <label :for="`link-display-${i}`">Name to display (*)</label>
                  <input placeholder="ex.: J.S. Bach: Partita for Violin Solo No. 1 in B Minor, BWV 1002 (@Barbican Centre, London - 26/10/2014)" class="rounded bg-white p-2 w-full" type="text" :id="`link-display-${i}`" v-model="media.instrumentLinks[i].display" :disabled="submittingUpdates === 'sent' || !processTurn"/>
                </div>
                <div class="w-full min-[640px]:w-2/4 flex flex-col">
                  <label :for="`link-name-${i}`">Link (*)</label>
                  <div class="w-full flex">
                    <input placeholder="ex.: https://www.google.com" class="rounded-l bg-white p-2 w-full" type="text" :id="`link-name-${i}`" v-model="media.instrumentLinks[i].name" :disabled="submittingUpdates === 'sent' || !processTurn"/>
                    <button class="rounded-r bg-white py-2 px-4" :value="`link-${i}`" @click="removeLink">
                      <Trash/>
                    </button>
                  </div>
                </div>
              </div>
          </li>
          <li v-else>No links were provided</li>
        </ul>
          <div v-if="processTurn && submittingUpdates !== 'sent'">
            <div class="mt-2 flex align-center justify-between py-2 px-4 rounded bg-stone-400 text-white">
              Add a link
              <button class="p-1 rounded cursor-pointer" @click="addLink">
                <AddIcon/>
              </button>
            </div>
          </div>
      </Accordion>
      <Accordion question="Audio files" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
        <ul class="flex flex-col gap-4">
          <li class="flex align-center justify-between" v-if="media.instrumentAudios.length > 0" v-for="(audio, i) in media.instrumentAudios" :key="audio.name">
            <div class="audios flex flex-col min-[640px]:flex-row gap-4 align-start">
              <audio controls :src="audio.file?.url ?? audio.localUrl"></audio>
              <p>{{ audio.name ?? audio.file.name}}</p>


            </div>
            <div v-if="processTurn && submittingUpdates !== 'sent'" class="flex gap-2 px-3">
              <label :for="`audio-${i}`" :id="`label-audio-${i}`" class="flex flex-col align-center justify-center label inline-block rounded cursor-pointer flex flex-col align-center p-1" style="border: #00000099 solid 1px">
                <Update />
                <input class="bg-sky-600 w-12 h-12" :id="`audio-${i}`" type="file" @change="updateAudio" accept="audio/*" :disabled="submittingUpdates === 'sent' || !processTurn"/>
              </label>
              <button class="p-1 rounded" :value="`audio-${i}`" @click="removeAudio" style="border: #00000099 solid 1px">
                <Trash/>
              </button>
            </div>
          </li>
          <li v-else>No audio files were provided</li>
        </ul>
        <div v-if="processTurn && submittingUpdates !== 'sent'">
          <label :for="`audio-${media.instrumentAudios.length}`" :id="`label-audio-${media.instrumentAudios.length}`" class="mt-4 flex align-center justify-between py-2 px-4 rounded bg-stone-400 text-white">
            Add a file
            <AddIcon class="cursor-pointer"/>
            <input :id="`audio-${media.instrumentAudios.length}`" type="file" @change="updateAudio" accept="audio/*"/>
          </label>
        </div>
      </Accordion>
    </div>
    <div v-if="isLoading === true"><Loader/></div>
    <div v-else-if="processTurn" class="w-full bg-white rounded shadow-md p-4 font-regular flex flex-col gap-4">
      <div class="pt-2 pb-4 px-4 font-medium">
        Did you make the changes that were requested?
      </div>
      <Accordion question="Ask MIR a question" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="rounded">

        <textarea placeholder="If you are not sure on how to proceed, or have any doubt, do not hesitate to ask" v-model="request" class="bg-menu w-full rounded h-[175px] p-4" :disabled="submittingUpdates === 'sent'"></textarea>
      </Accordion>
      <p v-if="errorLinkMessage !== ''" class="w-[95%] mx-auto text-start text-sm px-4 py-3 border bg-red-200 border-red-500 rounded">{{errorLinkMessage}}</p>
      <div class="w-full text-end mt-2">
        <button :class="`px-2 py-1 ${submittingUpdates === 'sent' ? 'text-slate-400' : 'text-sky-600'} rounded`" @click="toggleModal()" :style="submittingUpdates === 'sent' ? 'border: solid #94a3b8 1px' : 'border: solid #0284c7 1px'" :disabled="submittingUpdates === 'sent'">
          {{ submittingUpdates === 'sent' ? 'Updates sent!' : 'Send MIR your updates and / or questions' }}</button>
      </div>
      <div id="modal-request" :class="`${showRequestModal ? '' : 'hidden'} w-full h-full flex align-center justify-center fixed top-0 left-0 bg-slate-800/50`">
        <div :class="`rounded bg-white shadow-lg p-8 w-[600px] ${submittingUpdates === '' ? 'max-h-[80vh]' : ''} overflow-y-auto`">
          <div v-if="submittingUpdates === ''">
            <p class="mb-6">Here's a list of the changes you made:</p>
            <div v-if="updatedData.length > 0">
              <h5 class="pt-2 pb-4 px-4 font-medium" >Instrument data</h5>
            <ul class="bg-menu rounded p-4 mb-6">
              <li v-for="data in updatedData" :key="data.update">
                {{data.update}}
              </li>
            </ul>
            </div>

            <div v-if="updatedPics.length > 0 || deletedMedia.filter(el => el.type === 'image').length > 0">
              <h5 class="pt-2 pb-4 px-4 font-medium" >Images</h5>
              <ul class="bg-menu rounded p-4 mb-6">
                <li v-for="data in updatedPics" :key="data.update">
                  {{data.update}}
                </li>
                <li v-for="data in deletedMedia.filter(el => el.type === 'image')" :key="data.update">
                  {{data.update}}
                </li>
              </ul>
            </div>
            <div v-if="updatedLinks.length > 0 || deletedMedia.filter(el => el.type === 'link').length > 0">
              <h5 class="pt-2 pb-4 px-4 font-medium" >Video links</h5>
              <ul class="bg-menu rounded p-4 mb-6">
                <li v-for="data in updatedLinks" :key="data.update">
                  {{data.update}}
                </li>
                <li v-for="data in deletedMedia.filter(el => el.type === 'link')" :key="data.update">
                  {{data.update}}
                </li>
              </ul>
            </div>
            <div v-if="updatedAudios.length > 0 || deletedMedia.filter(el => el.type === 'audio').length > 0">
              <h5 class="pt-2 pb-4 px-4 font-medium" >Audio files</h5>
            <ul class="bg-menu rounded p-4 mb-6">
              <li v-for="data in updatedAudios" :key="data.update">
                {{data.update}}
              </li>
              <li v-for="data in deletedMedia.filter(el => el.type === 'audio')" :key="data.update">
                {{data.update}}
              </li>
            </ul>
            </div>
            <div>
            <div v-if="request !== ''">
              <h5 class="pt-2 pb-4 px-4 font-medium" >Requests</h5>
              <p class="bg-menu rounded p-4 mb-6">
                {{request}}
              </p>
            </div>
            </div>
            <div class="w-full flex align-center justify-between gap-4 mt-8">
              <h5 class="font-medium" >Are you sure to proceed?</h5>
              <div class="flex align-center gap-2">
                <button class="px-2 py-1 bg-sky-600 rounded text-white" @click="submitUpdates" >Yes</button>
                <button class="px-2 py-1 bg-slate-200 rounded text-slate-950" @click="toggleModal()">No</button>
              </div>
            </div>
          </div>
          <div v-else-if="submittingUpdates === 'sending'">
            <p class="mb-6">We are registering your edit request...</p>
            <div class="w-full flex align-center justify-center gap-4">
              <v-progress-circular size="18" indeterminate="disable-shrink"></v-progress-circular>
            </div>
          </div>
          <div v-else>
            <div class="w-full flex flex-col align-center justify-center gap-4">
              <p class="mb-2">Your request has been sent!</p>
              <div class="w-full flex align-center justify-center gap-4">
                <button class="px-2 py-1 bg-sky-600 rounded text-white" @click="toggleModal()">Ok</button>
              </div>
            </div>
          </div>
        </div>
      </div>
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

@media all and (min-width:640px){
  .audios {
    gap: 2rem !important;
    align-items: center !important;
  }
}

@media all and (min-width:640px){
  .list {
    gap: 0.5rem !important;
  }
}

@media all and (min-width:600px){
  .row-name {
    padding-right: 1.75rem !important;
    padding-left: 1.75rem !important;
  }
  .row {
    align-items: center !important;
  }
}
</style>