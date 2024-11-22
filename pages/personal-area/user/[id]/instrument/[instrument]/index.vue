<script setup lang="ts">
import {useAllUsersStore} from "@/stores/Users";

definePageMeta({
  layout: 'backoffice',
  middleware: ['backoffice']
})

const router = useRoute();
const userId = router.params.id;
const instrumentId = router.params.instrument;

const userStore = useUserStore();
const allUsersStore = useAllUsersStore();
const {currentUser} = storeToRefs(userStore);
const {users} = storeToRefs(allUsersStore);
const links = ref([]);
const pics = ref([]);
const audios = ref([]);
const notSelectable = ref({process:'', disabled:false});
const defaultPic = new URL(`@/assets/images/DSC3566_a4798d69-8980-44b4-afe4-cce077825676.webp`, import.meta.url).href

const tab = ref();

const singleUser = users.value.filter(el => el.user.objectId === userId)[0];
const instrument = singleUser.instruments.filter(el => el.objectId === instrumentId)[0];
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
  transform: (data) => {
    const steps:any[] = [];
    const operations = Object.groupBy(data, ({operationId}) => operationId);
    const operationsEntries = Object.entries(operations);
    operationsEntries.sort((a,b) => new Date(a[1][0].createdAt) - new Date(b[1][0].createdAt));
    operationsEntries.forEach(el => {
      steps.push({
        operationId: el[0],
        date: el[1][0].createdAt,
        agent: el[1][0].agent,
        actions: el[1]
      })
    })
    allUsersStore.storeApprovalProcess(userId, instrumentId, steps)
    return steps;
  }
})

const instrumentStatus = ref(instrument.status.name)
const status = ['Approved', 'Pending', 'Action Requested']

</script>

<template>
  <div class="flex flex-col gap-4 py-16">
    <h3 class="font-regular text-3xl pb-4 pl-2">INSTRUMENT PROFILE</h3>
    <v-card class="w-full px-8 py-8 font-regular">
      <div class="flex gap-4">
        <img class="w-24 h-24 rounded" :src="instrument.previewImage ? instrument.previewImage.url : defaultPic" alt="instrument-preview"/>
        <div>
          <h4 class="font-bold pt-2">{{instrument.name}}</h4>
          <p class="text-sm">{{singleUser.user.company ?? singleUser.user.name + " " + singleUser.user.lastname}}</p>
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
        <v-select :items="status" v-model="instrumentStatus" class="w-[90%] mx-auto" :disabled="true">
        </v-select>
      </v-card>

      <v-tabs-window v-model="tab" class="w-2/3">
        <v-tabs-window-item :value=1>
          <v-card class="mb-4">
            <v-card-title class="px-4 py-4" style="border-bottom: #0f172a solid 1px">Instrument type</v-card-title>
            <div class="flex align-center gap-8 p-6">
              <img class="rounded w-[50px] h-[50px] object-cover" alt="instrument-pic" src="@/assets/images/DSC3566_a4798d69-8980-44b4-afe4-cce077825676.webp"/>
              <p>{{instrument.type.name}}</p>
            </div>
          </v-card>

          <v-card class="mb-4">
            <v-card-title class="px-4 py-4" style="border-bottom: #0f172a solid 1px">Instrument info</v-card-title>
            <table class="w-full">
              <tbody class="text-sm">
              <tr>
                <td class="px-6 min-w-[150px]">Images</td>
                <td class="flex gap-2 py-4">
                  <p v-if="mediaStatus === 'pending'">Loading...</p>
                  <div v-else class="flex gap-2">
                    <img v-if="pics.length > 0" v-for="img in pics" :key="img.name" class="h-12 w-12 object-cover rounded" :src="img.file.url" alt="instrument-pic"/>
                    <p v-else>No pictures were uploaded for this instrument</p>
                  </div>
                </td>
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
          <v-card class="mb-4">
            <v-card-title class="px-4 py-4" style="border-bottom: #0f172a solid 1px">Video links</v-card-title>
            <v-card-item>
              <div v-if="mediaStatus === 'pending'">Loading...</div>
              <ul v-else>
                <li v-if="links.length === 0">No links were uploaded for this instrument</li>
                <li v-else v-for="link in links" :key="link.name" class="flex gap-8 py-2">
                  <NuxtLink :to="link.name">{{link.name}}</NuxtLink>
                </li>
              </ul>
            </v-card-item>
          </v-card>
          <v-card>
            <v-card-title class="px-4 py-4" style="border-bottom: #0f172a solid 1px">Audio files</v-card-title>
            <v-card-item>
              <div v-if="mediaStatus === 'pending'">Loading...</div>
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
            <div v-if="approvalStatus === 'pending'">Loading...</div>
            <div v-else>
              <ul class="p-4">
                <li v-for="(step, i) in approval" :key="step.actions[0].action.name + i">
                  <div class="bg-slate-100 rounded p-4 w-full">
                    <div class="flex align-center justify-between">
                      <span v-if="step.actions[0].action.name === 'Creation'">
                        {{step.actions[0].action.name === 'Creation' && step.agent.objectId !== currentUser.id
                          ? step.agent.company ?? step.agent.name + " " + step.agent.lastname + ' has ' + step.actions[0].action.description
                          : step.actions[0].action.name === 'Creation' && step.agent.objectId === currentUser.id
                              ? 'You have ' + step.actions[0].action.description
                              : 'The instrument has been submitted'}}
                        <span class="text-sm block">{{useDateFormat(step.date, 'DD/MM/YYYY').value}}, {{useDateFormat(step.date, 'HH:mm').value}} by {{step.agent.company ?? step.agent.name + " " + step.agent.lastname}}</span>
                      </span>
                      <span v-else-if="step.actions[0].action.name === 'Approval'">
                        {{step.actions[0].action.name === 'Approval' && step.agent.objectId !== currentUser.id
                          ? step.agent.company ?? step.agent.name + " " + step.agent.lastname + ' has ' + step.actions[0].action.description
                          : step.actions[0].action.name === 'Approval' && step.agent.objectId === currentUser.id
                              ? 'You have ' + step.actions[0].action.description
                              : 'The instrument has been approved'}}
                        <span class="text-sm block">{{useDateFormat(step.date, 'DD/MM/YYYY').value}}, {{useDateFormat(step.date, 'HH:mm').value}} by {{step.agent.company ?? step.agent.name + " " + step.agent.lastname}}</span>
                      </span>
                      <span v-else>
                        {{step.agent.objectId === currentUser.id ? 'You have ' : step.agent.company ?? step.agent.name + " " + step.agent.lastname + ' has '}}{{operationSummary(step.actions)}}
                        <span class="text-sm block">{{useDateFormat(step.date, 'DD/MM/YYYY').value}}, {{useDateFormat(step.date, 'HH:mm').value}} by {{step.agent.company ?? step.agent.name + " " + step.agent.lastname}}</span>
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

</style>