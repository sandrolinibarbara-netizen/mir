<script setup lang="ts">


import type {UpdatedAudios, UpdatedData, UpdatedLinks, UpdatedPics, Request, DeletedMedia} from "@/composables/types";
import {Trash} from "#components";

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

const links = [];
instrument.media.links.forEach(el => {
  links.push({objectId: el.objectId, oldName:el.name, name:el.name, display: el.display, newFile: false});
})

const media = ref({
  instrumentPics: instrument.media.pics,
  instrumentLinks: links,
  instrumentAudios: instrument.media.audios,
})

const blobImageUrls = ref({});
const blobAudioUrls = ref({});
const showFullPicModal = ref(false);
const carouselIndex = ref(0);
const carouselImage = ref({src:'/', alt:''})

const request = ref('');
const showRequestModal = ref(false);
const submittingUpdates = ref('');

const updatedData = ref<UpdatedData[]>([]);
const updatedLinks = ref<UpdatedLinks[]>([]);
const updatedPics = ref<UpdatedPics[]>([]);
const updatedAudios = ref<UpdatedAudios[]>([]);
const deletedMedia = ref<DeletedMedia[]>([])
const requestMessage = ref<Request>({request: request.value, actionType: 'I8AA16xOSF'});
const operationId = ref('');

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
  const [file] = e.target.files;

  const picsFilesPosition = Number(e.target.id.split('-')[1]);
  blobImageUrls.value[picsFilesPosition] = URL.createObjectURL(file);
  media.value.instrumentPics[picsFilesPosition] = {
    oldObjectId: media.value.instrumentPics[picsFilesPosition]?.objectId ?? undefined,
    oldObjectName: media.value.instrumentPics[picsFilesPosition]?.name ?? undefined,
    update: media.value.instrumentPics[picsFilesPosition] ? media.value.instrumentPics[picsFilesPosition].name + ' was replaced with ' + file.name : file.name + ' was added',
    newFile: !media.value.instrumentPics[picsFilesPosition],
    file: file,
    actionType: 'gDh7uY9Edh'
  };
}

function removePic(e) {
  const picsFilesPosition = Number(e.currentTarget.value.split('-')[1]);
  if(!media.value.instrumentPics[picsFilesPosition].newFile) {
    deletedMedia.value.push({
      oldObjectId: media.value.instrumentPics[picsFilesPosition].objectId ?? media.value.instrumentPics[picsFilesPosition].oldObjectId,
      type: 'image',
      update: media.value.instrumentPics[picsFilesPosition].name ? media.value.instrumentPics[picsFilesPosition].name + ' has been deleted' : media.value.instrumentPics[picsFilesPosition].oldObjectName + ' has been deleted',
      actionType: 'gDh7uY9Edh'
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
      actionType: 'gDh7uY9Edh'
    });
  }
  media.value.instrumentAudios.splice(audiosFilesPosition, 1);
}

function updateAudio(e) {
  const [file] = e.target.files;

  const audioFilesPosition = Number(e.target.id.split('-')[1]);
  blobAudioUrls.value[audioFilesPosition] = URL.createObjectURL(file);
  media.value.instrumentAudios[audioFilesPosition] = {
    oldObjectId: media.value.instrumentAudios[audioFilesPosition]?.objectId ?? undefined,
    oldObjectName: media.value.instrumentAudios[audioFilesPosition]?.name ?? undefined,
    update: media.value.instrumentAudios[audioFilesPosition] ? media.value.instrumentAudios[audioFilesPosition].name + ' was replaced with ' + file.name : file.name + ' was added',
    newFile: !media.value.instrumentAudios[audioFilesPosition],
    file: file,
    actionType: 'vghMoh8LaC'
  };
}

function removeLink(e) {
  const linkPosition = Number(e.currentTarget.value.split('-')[1]);
  if(!media.value.instrumentLinks[linkPosition].newFile) {
    deletedMedia.value.push({
      oldObjectId: media.value.instrumentLinks[linkPosition].objectId,
      type: 'link',
      update: media.value.instrumentLinks[linkPosition].oldName + ' has been deleted',
      actionType: '0Y8M2n8Y1O'
    });
  }
  media.value.instrumentLinks.splice(linkPosition, 1);
}

function addLink() {
  media.value.instrumentLinks.push({objectId: undefined, oldName:'', name: '', display: '', newFile: true});
  console.log(media.value.instrumentLinks)
}

function toggleModal() {
  showRequestModal.value = !showRequestModal.value;

  if(showRequestModal.value) {
    requestMessage.value.request = request.value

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
        updatedData.value.push({
          column: key,
          value: updatedValue,
          update: 'In the ' + key + ' column, "' + originalValue + '" was replaced with "' + updatedValue + '"',
          actionType: 'EvFeL9d6iU'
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
          actionType: '0Y8M2n8Y1O'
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
    console.log(instrumentId, updatedAudios.value);

    operationId.value = useUUID();
    console.log(operationId);
  }
}

function toggleModalPic(i:number) {
  carouselIndex.value = i;
  carouselImage.value.alt = media.value.instrumentPics[carouselIndex.value].name ? media.value.instrumentPics[carouselIndex.value].name : media.value.instrumentPics[carouselIndex.value].file.name;
  carouselImage.value.src = media.value.instrumentPics[carouselIndex.value].file.url ? media.value.instrumentPics[carouselIndex.value].file.url : blobImageUrls.value[i];
  showFullPicModal.value = true;
}

function changeIndex(step:'previous'|'next') {
  if(step === 'previous') {
    carouselIndex.value--;
    if(carouselIndex.value < 0) {
      carouselIndex.value = media.value.instrumentPics.length - 1
    }
  } else {
    carouselIndex.value++;
    if(carouselIndex.value > media.value.instrumentPics.length - 1) {
      carouselIndex.value = 0
    }
  }
  carouselImage.value.alt = media.value.instrumentPics[carouselIndex.value].name ? media.value.instrumentPics[carouselIndex.value].name : media.value.instrumentPics[carouselIndex.value].file.name;
  carouselImage.value.src = media.value.instrumentPics[carouselIndex.value].file.url ? media.value.instrumentPics[carouselIndex.value].file.url : blobImageUrls.value[carouselIndex.value];
}

function closeModal() {
  showFullPicModal.value = false;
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
          <tbody v-if="instrument.type.name === 'Violin'" class="text-sm">
            <tr>
              <td class="px-6 w-[200px]">Name</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.name" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
            </tr>
            <tr>
              <td class="px-6">Year</td>
              <td class="py-3"><input type="number" class="bg-slate-50 p-1 rounded w-full" v-model="violin.yearOfConstruction" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
            </tr>

            <tr>
              <td class="px-6">Size</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.measurements" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
            </tr>
            <tr>
              <td class="px-6">Varnish</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.varnish" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
            </tr>
            <tr>
              <td class="px-6">Board</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.board" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
            </tr>
            <tr>
              <td class="px-6">Bottom</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.bottom" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
            </tr>
            <tr>
              <td class="px-6">Strips</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.strips" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
            </tr>
            <tr>
              <td class="px-6">Top width</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.topWidth" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
            </tr>
            <tr>
              <td class="px-6">Central width</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.centralWidth" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
            </tr>
            <tr>
              <td class="px-6">Bottom width</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.bottomWidth" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
            </tr>
            <tr>
              <td class="px-6">Tag</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.tag" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
            </tr>
            <tr>
              <td class="px-6">Fork</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.fork" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
            </tr>
            <tr>
              <td class="px-6">Bridge</td>
              <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" v-model="violin.bridge" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
            </tr>
            <tr>
              <td class="px-6">Info</td>
              <td class="py-3 pr-6"><textarea class="bg-slate-50 p-1 rounded w-full" v-model="violin.description" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
            </tr>
          </tbody>
          <tbody v-if="instrument.type.name === 'Electric Guitar'" class="text-sm">
          <tr>
            <td class="px-6 w-[200px]">Name</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.name" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          <tr>
            <td class="px-6">Year</td>
            <td class="py-3"><input type="number" class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.yearOfConstruction" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          <tr>
            <td class="px-6">Varnish</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.varnish" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          <tr>
            <td class="px-6">Board</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.board" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Paletta</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.paletta" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Manico</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.manico" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Meccaniche</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.mech" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Binding</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.binding" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Battipenna</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.battipenna" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Cordiera</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.cordiera" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Corde</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.corde" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Pick up</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.pickup" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          <tr v-if="instrument.type.name === 'Electric Guitar'">
            <td class="px-6">Tastiera</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.tastiera" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          <tr>
            <td class="px-6">Fork</td>
            <td class="py-3"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.fork" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          <tr>
            <td class="px-6">Info</td>
            <td class="py-3 pr-6"><input class="bg-slate-50 p-1 rounded w-full" :value="electricGuitar.description" :disabled="submittingUpdates === 'sent' || !processTurn"/></td>
          </tr>
          </tbody>
        </table>
      </Accordion>
      <Accordion question="Images" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
        <div class="flex flex-wrap gap-4">
          <div class="flex flex-col gap-2" v-if="media.instrumentPics.length > 0" v-for="(pic, i) in media.instrumentPics" :key="pic.name">
            <label :for="`pic-${i}`" :id="`label-pic-${i}`" class="relative w-[200px] h-[200px] flex flex-col align-center justify-center label inline-block rounded cursor-pointer flex flex-col align-center">
              <img :id="`preview-pic-${i}`" class="rounded w-[200px] h-[200px] object-cover" :alt="pic.name" :src="pic.file?.url ?? blobImageUrls[i]"/>
              <span class="absolute top-0 right-0 mt-2 mr-2 flex gap-2">
                <button class="bg-slate-50 rounded p-1" :value="`pic-${i}`" @click="toggleModalPic(i)">
                  <View/>
                </button>
                <button v-if="processTurn && submittingUpdates !== 'sent'" class="bg-slate-50 rounded p-1" :value="`pic-${i}`" @click="removePic">
                  <Trash/>
                </button>
              </span>
            </label>
            <input :id="`pic-${i}`" type="file" @change="updatePic" accept="image/*" :disabled="submittingUpdates === 'sent' || !processTurn"/>
            <p :id="`name-pic-${i}`" class="max-w-[200px] break-all">{{pic.name ?? pic.file.name}}</p>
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
          <p v-else>No images were provided</p>
          <div v-if="processTurn && submittingUpdates !== 'sent'">
            <label :for="`pic-${media.instrumentPics.length}`" :id="`label-pic-${media.instrumentPics.length}`" class="w-[200px] h-[200px] flex flex-col align-center justify-center label inline-block bg-sky-200 rounded px-8 py-2 cursor-pointer flex flex-col align-center" style="border:#0ea5e9 dashed 2px">
              <Upload width="48px" height="48px"/>
              Choose a photo
            </label>
            <input :id="`pic-${media.instrumentPics.length}`" type="file" @change="updatePic" accept="image/*"/>
          </div>
        </div>
      </Accordion>
      <Accordion question="Video links" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="bg-menu rounded">
        <ul class="flex flex-col w-full gap-2">
          <li v-if="media.instrumentLinks.length > 0" v-for="(link, i) in media.instrumentLinks" :key="`input-link-${i}`" class="flex align-center justify-between">
              <div class="flex gap-2 w-full">
                <div class="w-2/4">
                  <label :for="`link-display-${i}`">Name to display</label>
                  <input placeholder="ex.: J.S. Bach: Partita for Violin Solo No. 1 in B Minor, BWV 1002 (@Barbican Centre, London - 26/10/2014)" class="rounded bg-white p-2 w-full" type="text" :id="`link-display-${i}`" v-model="media.instrumentLinks[i].display" :disabled="submittingUpdates === 'sent' || !processTurn"/>
                </div>
                <div class="w-2/4 flex flex-col">
                  <label :for="`link-name-${i}`">Link</label>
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
            <div class="flex gap-4 align-center ">
              <audio controls :src="audio.file?.url ?? blobAudioUrls[i]"></audio>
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
    <div v-if="isLoading === true">Loading...</div>
    <div v-else-if="processTurn" class="w-full bg-white rounded shadow-md p-4 font-regular flex flex-col gap-4">
      <div class="pt-2 pb-4 px-4 font-medium">
        Did you make the changes that were requested?
      </div>
      <Accordion question="Ask MIR a question" item-classes="w-[95%] mx-auto bg-white rounded shadow-md p-4" body-classes="rounded">

        <textarea placeholder="If you are not sure on how to proceed, or have any doubt, do not hesitate to ask" v-model="request" class="bg-menu w-full rounded h-[175px] p-4" :disabled="submittingUpdates === 'sent'"></textarea>
      </Accordion>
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
    <div class="w-full mt-12">
      <BackButton content="Back to the instrument profile" background="bg-transparent" :back="true"/>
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