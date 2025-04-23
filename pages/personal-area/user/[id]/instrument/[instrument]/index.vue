<script setup lang="ts">
import {useAllUsersStore} from "@/stores/Users";
import Slideshow from "@/components/Slideshow.vue";
import {dbColumnFormat} from "@/composables/stringModders";

definePageMeta({
  layout: 'backoffice',
  middleware: 'admin'
})

const router = useRoute();
const userId = router.params.id;
const instrumentId = router.params.instrument;
const query = router.query.status;

const userStore = useUserStore();
const allUsersStore = useAllUsersStore();
const {currentUser} = storeToRefs(userStore);

const {users} = storeToRefs(allUsersStore);

let singleUser;
let instruments;
let infos;

switch(query) {
  case 'active':
    singleUser = users.value.active.infos.filter(el => el.userInfo.objectId === userId)[0];
    infos = singleUser.userInfo;
    instruments = singleUser.userInfo.instruments;
    break;
  case 'pending':
    singleUser = users.value.pending.infos.filter(el => el.user.objectId === userId)[0];
    infos = singleUser.user;
    instruments = singleUser.instruments;
    break;
  case 'canceled':
    singleUser = users.value.canceled.infos.filter(el => el.user.objectId === userId)[0];
    infos = singleUser.user;
    instruments = singleUser.instruments;
    break;
}

const links = ref([]);
const pics = ref([]);
const audios = ref([]);
const defaultPic = new URL(`@/assets/images/DSC3566_a4798d69-8980-44b4-afe4-cce077825676.webp`, import.meta.url).href
const tab = ref();
const slideshow = ref(null);
const toggleModal = (i:number) => {
  slideshow.value.toggleModal(i)
}

const instrument = instruments.filter(el => el.objectId === instrumentId)[0];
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
instrumentMap.delete('description');
instrumentMap.delete('topInstrument');
instrumentMap.delete('deletionRequest');
instrumentMap.delete('deletionMessage');
instrumentMap.delete('className');

const {data: media, status: mediaStatus} = useLazyFetch(`/api/instruments/media/${instrumentId}`, {
  transform: (data) => {
    data.forEach(el => {
      switch(el.type) {
        case 'link':
          links.value.push(el);
          break;
        case 'image':
          pics.value.push(el);
          break;
        case 'audio':
          audios.value.push(el);
          break;
      }
    });
    const mediaArr = {links: links.value, pics: pics.value, audios: audios.value};
    allUsersStore.storeInstrumentMedia(userId, instrumentId, mediaArr);
  }
})
const {data: approval, status: approvalStatus} = useLazyFetch(`/api/instruments/approval/${instrumentId}`, {
  method: 'POST',
  body: {
    sessionToken: currentUser.value.token,
  },
  transform: (data) => {
    const steps:any[] = [];
    const operations = Object.groupBy(data, ({operationId}) => operationId);
    const operationsEntries = Object.entries(operations);
    operationsEntries.sort((a,b) => new Date(a[1][0].createdAt) - new Date(b[1][0].createdAt));
    operationsEntries.forEach(el => {
      let agent;
      if(el[1][0].agent) {
        agent = el[1][0].agent
      } else {
        agent = {name: 'Account', lastname: 'Deleted'}
      }
      steps.push({
        operationId: el[0],
        date: el[1][0].createdAt,
        agent: agent,
        actions: el[1]
      })
    })
    allUsersStore.storeApprovalProcess(userId, instrumentId, steps);
    return steps;
  }
})

const instrumentStatus = ref(instrument.status.name)
const status = ['Approved', 'Pending', 'Action Requested']

</script>

<template>
  <Slideshow :data=pics type='instrument' ref="slideshow"/>
  <div class="flex flex-col gap-4 py-16">
    <div class="w-full">
      <BackButton content="Back" :back="true"/>
    </div>
    <h3 class="font-regular text-3xl pb-4 pl-2">INSTRUMENT PROFILE</h3>
    <v-card class="w-full px-8 py-8 font-regular">
      <div class="flex gap-4">
        <img class="w-24 h-24 rounded object-cover" :src="instrument.previewImage ? instrument.previewImage.url : defaultPic" alt="instrument-preview"/>
        <div>
          <h4 class="font-bold pt-2">{{instrument.name}}</h4>
          <p class="text-sm">{{singleUser.type === 'Collector' ? infos.company : infos.name + " " + infos.lastname}}</p>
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
    <div class="flex flex-col-reverse gap-4 min-[840px]:flex-row">

      <v-card title="Status" class="w-full min-[840px]:w-1/3 h-[150px]">
        <v-select :items="status" v-model="instrumentStatus" class="w-[90%] mx-auto" :disabled="true">
        </v-select>
      </v-card>

      <v-tabs-window v-model="tab" class="w-full min-[840px]:w-2/3">
        <v-tabs-window-item :value=1>
          <v-card class="mb-4">
            <v-card-title class="px-4 py-4" style="border-bottom: #0f172a solid 1px">Instrument type</v-card-title>
            <div class="flex align-center gap-8 p-6">
              <img v-if="instrument.type.name === 'Acoustic Guitar' || instrument.type.name === 'Electric Guitar' || instrument.type.name === 'Classical Guitar'" class="rounded w-[50px] h-[50px] object-cover" alt="instrument-pic" src="@/assets/images/chitarra_sceltastrum.jpg"/>
              <img v-else class="rounded w-[50px] h-[50px] object-cover" alt="instrument-pic" src="@/assets/images/violino-arco.webp"/>
              <p>{{instrument.type.name}}</p>
            </div>
          </v-card>

          <v-card class="mb-4" style="z-index: 50">
            <v-card-title class="px-4 py-4" style="border-bottom: #0f172a solid 1px">Instrument info</v-card-title>
            <table class="w-full">
              <tbody class="text-sm">
              <tr>
                <td class="px-6 w-[150px] min-[600px]:w-[240px]">Images</td>
                <td class="flex gap-2 py-4">
                  <p v-if="mediaStatus === 'pending'"><Loader/></p>
                  <div v-else class="flex gap-2 relative">
                    <button v-if="pics.length > 0" v-for="(img, i) in pics" :key="img.name" @click="toggleModal(i)">
                      <img class="h-12 w-12 object-cover rounded" :src="img.file.url" :alt="img.name"/>
                    </button>
                    <p v-else>No pictures were uploaded for this instrument</p>
                  </div>
                </td>
              </tr>

              <tr>
                <td class="px-6">Name</td>
                <td class="py-4">{{instrument.name}}</td>
              </tr>
              <tr>
                <td class="px-6">Year <span v-if="instrument.type.name === 'Violin' || instrument.type.name === 'Viola' || instrument.type.name === 'Cello' || instrument.type.name === 'Double Bass'"> of Construction</span></td>
                <td class="py-4">{{instrument.year ?? instrument.yearOfConstruction}}</td>
              </tr>
              <tr v-for="key in instrumentMap" :key="key[0]">
                <td class="px-6">{{ dbColumnFormat(key[0]) }}</td>
                <td class="py-4">
                  {{ key[1] !== 0 ? key[1] : '-' }}
                  <span v-if="
                  key[1] !== 0 && (((instrument.type.name === 'Violin' || instrument.type.name === 'Viola' || instrument.type.name === 'Cello' || instrument.type.name === 'Double Bass')
                  && (key[0] !== 'name' && key[0] !== 'year-of-construction' && key[0] !== 'model' && key[0] !== 'wood' && key[0] !== 'varnish' && key[0] !== 'sound'))
                  || (instrument.type.name === 'Bow' && (key[0] === 'length-of-stick' || key[0] === 'diameter-of-the-ivory-circles' || key[0] === 'diameter-of-the-mother-of-pearl-eyes')))
                "> mm</span>
                </td>
              </tr>
              <tr>
                <td class="px-6">Info</td>
                <td class="py-4 pr-6">{{instrument.info ?? '-'}}</td>
              </tr>
              </tbody>
            </table>
          </v-card>
          <v-card class="mb-4">
            <v-card-title class="px-4 py-4" style="border-bottom: #0f172a solid 1px">Video links</v-card-title>
            <v-card-item>
              <div v-if="mediaStatus === 'pending'"><Loader/></div>
              <ul v-else>
                <li v-if="links.length === 0">No links were uploaded for this instrument</li>
                <li v-else v-for="link in links" :key="link.name" class="flex gap-8 py-2">
                  <NuxtLink :to="link.name" target="_blank">{{link.display}}</NuxtLink>
                </li>
              </ul>
            </v-card-item>
          </v-card>
          <v-card>
            <v-card-title class="px-4 py-4" style="border-bottom: #0f172a solid 1px">Audio files</v-card-title>
            <v-card-item>
              <div v-if="mediaStatus === 'pending'"><Loader/></div>
              <ul v-else>
                <li v-if="audios.length === 0">No audio files were uploaded for this instrument</li>
                <li v-else v-for="audio in audios" :key="audio.file.name" class="flex gap-8 py-2 align-center">
                  <audio controls :src="audio.file.url"></audio>
                </li>
              </ul>
            </v-card-item>
          </v-card>
        </v-tabs-window-item>

        <v-tabs-window-item :value=2>
          <v-card title="Approval process">
            <div v-if="approvalStatus === 'pending'"><Loader/></div>
            <div v-else>
              <ul class="p-4">
                <li v-for="(step, i) in approval" :key="step.actions[0].action.name + i">
                  <div class="bg-slate-100 rounded p-4 w-full">
                    <div class="flex align-center justify-between">
                      <span v-if="step.actions[0].action.name === 'Creation'">
                        {{step.actions[0].action.name === 'Creation' && step.agent.objectId !== currentUser.id
                          ? `${step.agent.name + " " + step.agent.lastname} has ${step.actions[0].action.description}`
                          : step.actions[0].action.name === 'Creation' && step.agent.objectId === currentUser.id
                              ? 'You have ' + step.actions[0].action.description
                              : 'The instrument has been submitted'}}
                        <span class="text-sm block">{{useDateFormat(step.date, 'DD/MM/YYYY').value}}, {{useDateFormat(step.date, 'HH:mm').value}} by {{step.agent.name + " " + step.agent.lastname}}</span>
                      </span>
                      <span v-else-if="step.actions[0].action.name === 'Approval'">
                        {{step.actions[0].action.name === 'Approval' && step.agent.objectId !== currentUser.id
                          ? `${step.agent.name + " " + step.agent.lastname} has ${step.actions[0].action.description}`
                          : step.actions[0].action.name === 'Approval' && step.agent.objectId === currentUser.id
                              ? 'You have ' + step.actions[0].action.description
                              : 'The instrument has been approved'}}
                        <span class="text-sm block">{{useDateFormat(step.date, 'DD/MM/YYYY').value}}, {{useDateFormat(step.date, 'HH:mm').value}} by {{step.agent.name + " " + step.agent.lastname}}</span>
                      </span>
                      <span v-else>
                        {{step.agent.objectId === currentUser.id ? 'You have ' : step.agent.name + " " + step.agent.lastname + ' has '}}{{operationSummary(step.actions)}}
                        <span class="text-sm block">{{useDateFormat(step.date, 'DD/MM/YYYY').value}}, {{useDateFormat(step.date, 'HH:mm').value}} by {{step.agent.name + " " + step.agent.lastname}}</span>
                      </span>
                      <div v-if="i === approval.length - 1 && step.actions[0].action.name !== 'Approval'">
                        <NuxtLink :to="`/personal-area/user/${userId}/instrument/${instrumentId}/approval`" class="px-3 py-2 rounded bg-sky-600 text-white">View</NuxtLink>
                      </div>
                    </div>
                    <div v-if="step.actions[0].action.name !== 'Creation' && step.actions[0].action.name !== 'Approval'" class="block rounded bg-slate-50 p-2 mt-4">
                      <p class="flex gap-2 align-center" v-for="action in step.actions" :key="action.updates ?? action.request">
                        <span class="w-8">
                          <Message v-if="action.request" class="w-8"/>
                          <Update v-else class="w-8"/>
                        </span>
                        {{action.updates ?? action.request}}
                      </p>
                    </div>
                  </div>
                  <div v-if="i !== approval.length - 1" class="ml-4 h-12 w-full text-white" style="border-left: dashed #94a3b8 2px">-</div>
                </li>
              </ul>
            </div>
          </v-card>
        </v-tabs-window-item>
      </v-tabs-window>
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