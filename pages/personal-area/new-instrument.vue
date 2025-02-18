<script setup lang="ts">
  import {useUserStore} from "@/stores/User";
  import {Trash} from "#components";

  definePageMeta({
    layout: 'backoffice',
    middleware: 'constructor-collector'
  });

  type Category = {
    name: string,
    src: string
  }

  type Link = {
    name: string,
    display: string
  }

  const userStore = useUserStore();
  const {currentUser, userData} = storeToRefs(userStore);

  if(currentUser.value.role !== 'Constructor' && currentUser.value.role !== 'Collector') {
    await navigateTo('/permission-denied');
  }

  const { data:types, status } = useLazyFetch('/api/instruments/categoriesTypes', {
    transform: (data) => {
      const categoriesArr:Category[] = [];
      data.forEach(el => {
        if(categoriesArr.filter(sel => sel.name === el.category.name).length === 0) {
          if(el.category.name === 'Plucked Instrument') {
            categoriesArr.push({name: el.category.name, src : new URL(`@/assets/images/pc_main_acoustic_guitars_na_sp.jpg`, import.meta.url).href})
          } else if(el.category.name === 'Bowed String Instrument') {
            categoriesArr.push({name: el.category.name, src : new URL(`@/assets/images/DSC3566_a4798d69-8980-44b4-afe4-cce077825676.webp`, import.meta.url).href})
          }
        }
      })
      data.unshift({categories: categoriesArr});
      return data;
    }
  });

  const selectedStepper = ref(1);
  const errorMessage = ref('');

  const selectedCategory = ref('');
  const typesList = ref<any>([]);

  const selectedType = ref();

  const picsFiles = ref([]);
  const audioFiles = ref([]);
  const links = ref<Link[]>([]);

  // instruments data refs
  const electricGuitar = ref<ElectricGuitar>({
    name: '',
    maker: '',
    year: '',
    neck: '',
    body: '',
    'tuning-machines': '',
    binding: '',
    pickguard: '',
    bridge: '',
    strings: '',
    'scale-length': '',
    pickup: '',
    fretboard: '',
    varnish: '',
    info: '',
    instrumentPics: [],
    instrumentLinks: [],
    instrumentAudios: [],
    type: ''
  });
  const acousticGuitar = ref<AcousticGuitar>({
    name: '',
    maker: '',
    year: '',
    neck: '',
    soundboard: '',
    back: '',
    sides: '',
    bridge: '',
    rosette: '',
    'tuning-machines': '',
    'scale-length': '',
    fretboard: '',
    varnish: '',
    info: '',
    instrumentPics: [],
    instrumentLinks: [],
    instrumentAudios: [],
    type: ''
  });
  const classicalGuitar = ref<AcousticGuitar>({
    name: '',
    maker: '',
    year: '',
    neck: '',
    soundboard: '',
    back: '',
    sides: '',
    bridge: '',
    rosette: '',
    'tuning-machines': '',
    'scale-length': '',
    fretboard: '',
    varnish: '',
    info: '',
    instrumentPics: [],
    instrumentLinks: [],
    instrumentAudios: [],
    type: ''
  });
  const violin = ref<Violin>({
    name: '',
    'year-of-construction': '',
    'body-length': '',
    'stop-length': '',
    'upper-bouts-length': '',
    'c-bouts': '',
    'lower-bouts-length': '',
    'ff-holes-distance': '',
    'upper-ribs-height': '',
    'lower-ribs-height': '',
    model: '',
    wood: '',
    sound: '',
    varnish: '',
    info: '',
    instrumentPics: [],
    instrumentLinks: [],
    instrumentAudios: [],
    type: ''
  });
  const viola = ref<Violin>({
    name: '',
    'year-of-construction': '',
    'body-length': '',
    'stop-length': '',
    'upper-bouts-length': '',
    'c-bouts': '',
    'lower-bouts-length': '',
    'ff-holes-distance': '',
    'upper-ribs-height': '',
    'lower-ribs-height': '',
    model: '',
    wood: '',
    sound: '',
    varnish: '',
    info: '',
    instrumentPics: [],
    instrumentLinks: [],
    instrumentAudios: [],
    type: ''
  });
  const cello = ref<Violin>({
    name: '',
    'year-of-construction': '',
    'body-length': '',
    'stop-length': '',
    'upper-bouts-length': '',
    'c-bouts': '',
    'lower-bouts-length': '',
    'ff-holes-distance': '',
    'upper-ribs-height': '',
    'lower-ribs-height': '',
    model: '',
    wood: '',
    sound: '',
    varnish: '',
    info: '',
    instrumentPics: [],
    instrumentLinks: [],
    instrumentAudios: [],
    type: ''
  });
  const doubleBass = ref<Violin>({
    name: '',
    'year-of-construction': '',
    'body-length': '',
    'stop-length': '',
    'upper-bouts-length': '',
    'c-bouts': '',
    'lower-bouts-length': '',
    'ff-holes-distance': '',
    'upper-ribs-height': '',
    'lower-ribs-height': '',
    model: '',
    wood: '',
    sound: '',
    varnish: '',
    info: '',
    instrumentPics: [],
    instrumentLinks: [],
    instrumentAudios: [],
    type: ''
  });
  const bow = ref<Bow>({
    stick: '',
    'length-of-stick': '',
    frog: '',
    pins: '',
    'screw-and-eyelet': '',
    'diameter-of-the-ivory-circles': '',
    'diameter-of-the-mother-of-pearl-eyes': '',
    ferrule: '',
    button: '',
    'branding-iron': '',
    instrumentPics: [],
    instrumentLinks: [],
    instrumentAudios: [],
    info: '',
    type: ''
  })
  let instrumentMap;

  const disableButton = ref(false);

  function selectCategory(e) {
    clearError();
    selectedType.value = undefined;
    selectedCategory.value = e.currentTarget.value;
    typesList.value = [];
    selectedType.value = undefined;
    if(e.currentTarget.value === 'Bowed String Instrument') {
      types.value.forEach(el => {
          if(el.name && el.category.name === 'Bowed String Instrument') typesList.value.push(el.name);
      })
    } else if(e.currentTarget.value === 'Plucked Instrument') {
      types.value.forEach(el => {
        if(el.name && el.category.name === 'Plucked Instrument') typesList.value.push(el.name);
      })
    }
  }

  function clearError() {
    errorMessage.value = '';
  }

  function addType() {
    clearError();
    const type = types.value.filter(el => el.name === selectedType.value)[0];
    switch(selectedType.value) {
      case 'Violin':
        violin.value.type = type.objectId;
        break;
      case 'Electric Guitar':
        electricGuitar.value.type = type.objectId;
        break;
      case 'Viola':
        viola.value.type = type.objectId;
        break;
      case 'Acoustic Guitar':
        acousticGuitar.value.type = type.objectId;
        break;
      case 'Cello':
        cello.value.type = type.objectId;
        break;
      case 'Double Bass':
        doubleBass.value.type = type.objectId;
        break;
      case 'Bow':
        bow.value.type = type.objectId;
        break;
    }
  }

  function next() {
    if(selectedStepper.value === 1 && (selectedCategory.value === '' || !selectedType.value)) {
      errorMessage.value = 'Please choose both the category and the type of the instrument you want to add.';
      return;
    }
    if (selectedStepper.value < 5) {
      selectedStepper.value += 1;
    }
    if(selectedStepper.value === 5) {
      instrumentMap = mapInstrument(chosenType())
    }
  }

  function chosenType() {
    let chosenType;
    switch(selectedType.value) {
      case 'Violin':
        chosenType = violin.value;
        break;
      case 'Electric Guitar':
        chosenType = electricGuitar.value;
        break;
      case 'Viola':
        chosenType = viola.value;
        break;
      case 'Acoustic Guitar':
        chosenType = acousticGuitar.value;
        break;
      case 'Cello':
        chosenType = cello.value;
        break;
      case 'Double Bass':
        chosenType = doubleBass.value;
        break;
      case 'Bow':
        chosenType = bow.value;
        break;
      case 'Classical Guitar':
        chosenType = classicalGuitar.value;
        break;
    }
    return chosenType;
  }
  function mapInstrument(instrument:Ref<any>, extended?:boolean) {
    const instrumentMap = new Map(Object.entries(instrument));
    if(extended) instrumentMap.delete('info');
    instrumentMap.delete('instrumentPics');
    instrumentMap.delete('instrumentAudios');
    instrumentMap.delete('instrumentLinks');
    instrumentMap.delete('type');
    console.log(instrumentMap)
    return instrumentMap;
  }

  function addPic(e) {
    const picsFilesPosition = Number(e.target.id.split('-')[1]);
    const [file] = e.target.files;
    console.log(file)
    if (picsFilesPosition <= picsFiles.value.length) {
      picsFiles.value[picsFilesPosition] = {file, url: URL.createObjectURL(file)}
    } else {
      picsFiles.value.push({file, url: URL.createObjectURL(file)});
    }
  }

  function addMultiPic(e) {
    const input = document.getElementById('pic-' + Number(e.target.id.split('-')[1]));
    for(let i = 0; i < input.files.length; i++) {
      const file = input.files[i]
      picsFiles.value.push({file, url: URL.createObjectURL(file)})
    }
  }

  function removePic(e) {
    const picsFilesPosition = Number(e.currentTarget.value.split('-')[1]);
    picsFiles.value.splice(picsFilesPosition, 1);
  }

  function addAudio(e) {
    const audioFilesPosition = Number(e.target.id.split('-')[1])
    const [file] = e.target.files;
    if(audioFilesPosition <= audioFiles.value.length) {
      audioFiles.value[audioFilesPosition] = {file, url:URL.createObjectURL(file)}
    } else {
      audioFiles.value.push({file, url:URL.createObjectURL(file)});
    }
  }

  function removeAudio(e) {
    const audioFilesPosition = Number(e.currentTarget.value.split('-')[1]);
    audioFiles.value.splice(audioFilesPosition, 1);
  }

  function addLink() {
    links.value.push({name: '', display: ''});
    console.log(links.value)
  }

  function removeLink(e) {
    console.log(links.value)
    const linkPosition = Number(e.currentTarget.value.split('-')[1]);
    links.value.splice(linkPosition, 1);
    console.log(links.value)
  }

  async function submit() {
    disableButton.value = true;

    if(currentUser.value.role === 'Constructor') {
      const instrumentYears: number[] = [];
      const yearsCount = {}
      userData.value.instruments.forEach(el => instrumentYears.push(el.year));
      instrumentYears.forEach(el => {
        if (!yearsCount[el]) {
          yearsCount[el] = 1
        } else {
          yearsCount[el]++
        }
      })
      const map = new Map(Object.entries(yearsCount));
      console.log(userData.value)
      console.log(map)
      for (let [key, value] of map.entries()) {
        if(chosenType().year === key && value as number > 9) {
          errorMessage.value = 'You have already uploaded 10 instruments for the year ' + key + '.'
          return;
        }
      }
    }
    chosenType().instrumentPics = picsFiles.value.map(el => el.file);
    chosenType().instrumentAudios = audioFiles.value.map(el => el.file);
    chosenType().instrumentLinks = links.value;
    await userStore.createInstrument(chosenType());
    disableButton.value = false;
  }
</script>

<template>
  <div v-if="status === 'pending'"> Loading...</div>
  <v-stepper v-else editable v-model="selectedStepper" :items="['Instrument type', 'Data and photo', 'Video links', 'Audio files', 'Recap']" bg-color="#EFEFEF" class="w-[100%] m-auto py-12 large">
    <template v-slot:item.1>
      <div class="flex flex-col align-center justify-center gap-8">
        <h3 class="font-semibold text-xl font-regular">Instrument category info</h3>
        <p class="w-[80%] text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vulputate ut odio vel scelerisque.
          Quisque condimentum, urna id dapibus dictum, dui mauris lacinia lacus, eget gravida diam sapien ac ante.
          Phasellus tincidunt ligula ac tristique pretium. Quisque rutrum porta mi, in accumsan sem facilisis a.</p>
        <div class="flex align-center justify-center w-full gap-4">
          <div v-for="category in types[0].categories" :key="category.name" class="flex flex-col gap-4 align-center w-[40%]">
            <button :value="`${category.name}`" @click="selectCategory" :class="`rounded ${selectedCategory === category.name ? 'active' : ''}`">
            <img alt="guitar" :src="`${category.src}`" class="w-full rounded"/>
            </button>
              <p>{{category.name}}</p>
          </div>
        </div>
        <v-select v-if="selectedCategory !== ''" v-model="selectedType" :items="typesList" :disabled="typesList.length === 0" class="w-[200px]" @update:modelValue="addType"></v-select>
      </div>
    </template>
    <template v-slot:item.2>
      <div class="flex flex-col align-center justify-center gap-8">
        <h3 class="font-semibold text-xl font-regular">Instrument pictures <em>(max 6)</em></h3>
          <p class="w-[80%] text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vulputate ut odio vel scelerisque.
            Quisque condimentum, urna id dapibus dictum, dui mauris lacinia lacus, eget gravida diam sapien ac ante.
            Phasellus tincidunt ligula ac tristique pretium. Quisque rutrum porta mi, in accumsan sem facilisis a.</p>
        <ul class="flex flex-wrap gap-4">
          <li v-for="(pic, n) in picsFiles" :key="pic.file.name">
            <label :for="`pic-${n}`" :id="`label-pic-${n}`" class="relative w-[200px] h-[200px] flex flex-col align-center justify-center label inline-block rounded cursor-pointer flex flex-col align-center">
              <img :src="pic.url" :id="`preview-pic-${n}`" class="rounded w-[200px] h-[200px] object-cover" :alt="pic.file.name"/>
              <span class="absolute top-0 right-0 mt-2 mr-2">
                <button class="bg-slate-50 rounded p-1" :value="`pic-${n}`" @click="removePic">
                  <Trash/>
                </button>
              </span>
            </label>
          <input :id="`pic-${n}`" type="file" @change="addPic" accept="image/*"/>
          </li>
          <li>
            <label :for="`pic-${picsFiles.length}`" :id="`label-pic-${picsFiles.length}`" class="w-[200px] h-[200px] flex flex-col align-center justify-center label inline-block bg-sky-200 rounded px-8 py-2 cursor-pointer flex flex-col align-center" style="border:#0ea5e9 dashed 2px">
              <Upload width="48px" height="48px"/>
              Choose a photo
            </label>
            <input :id="`pic-${picsFiles.length}`" type="file" @change="addMultiPic" accept="image/*" multiple/>
          </li>
        </ul>
        <form @submit.prevent="submit()" id="instrument-data" class="w-[80%] flex flex-col align-center justify-center gap-8">
          <h3 class="font-semibold text-xl font-regular">Instrument data</h3>
          <p class="text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vulputate ut odio vel scelerisque.
            Quisque condimentum, urna id dapibus dictum, dui mauris lacinia lacus, eget gravida diam sapien ac ante.
            Phasellus tincidunt ligula ac tristique pretium. Quisque rutrum porta mi, in accumsan sem facilisis a.</p>

          <div v-if="selectedType" class="flex gap-[4%] w-full flex-wrap">
            <label v-for="key in mapInstrument(chosenType(), true)" :key="key[0]" :for="key" class="flex flex-col gap-1 w-[48%] mt-4">
              <span>
                <span>{{propertyName(key[0], '-')}}</span>
                <span v-if="
                  ((selectedType === 'Violin' || selectedType === 'Viola' || selectedType === 'Cello' || selectedType === 'Double Bass')
                  && (key[0] !== 'name' && key[0] !== 'year-of-construction' && key[0] !== 'model' && key[0] !== 'wood' && key[0] !== 'varnish' && key[0] !== 'sound'))
                  || (selectedType === 'Bow' && (key[0] === 'length-of-stick' || key[0] === 'diameter-of-the-ivory-circles' || key[0] === 'diameter-of-the-mother-of-pearl-eyes'))
                "> (mm)</span>
              </span>
              <input :id="key" type="text" class="rounded bg-white p-2" v-model="chosenType()[key[0]]"/>
            </label>
          </div>
            <label v-if="selectedType" for="bio" class="flex flex-col gap-1 w-full">Info
              <textarea @input="console.log(chosenType())" id="bio" type="text" class="rounded bg-white p-2 h-[200px]" v-model="chosenType()['info']"/>
            </label>
        </form>
      </div>
    </template>
    <template v-slot:item.3>
      <div class="flex flex-col align-center justify-center gap-8">
        <h3 class="font-semibold text-xl font-regular">Video links</h3>
        <p class="w-[80%] text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vulputate ut odio vel scelerisque.
          Quisque condimentum, urna id dapibus dictum, dui mauris lacinia lacus, eget gravida diam sapien ac ante.
          Phasellus tincidunt ligula ac tristique pretium. Quisque rutrum porta mi, in accumsan sem facilisis a.</p>
        <ul class="flex flex-col gap-2 w-[80%]">
          <li v-for="(link, n) in links" class="flex" :key="`link-${n}`">
            <div class="flex gap-2 w-full">
              <div class="w-2/4">
                <label :for="`link-display-${n}`">Name to display</label>
                <input placeholder="ex.: J.S. Bach: Partita for Violin Solo No. 1 in B Minor, BWV 1002 (@Barbican Centre, London - 26/10/2014)" class="rounded bg-white p-2 w-full" type="text" :id="`link-display-${n}`" v-model="links[n].display"/>
              </div>
              <div class="w-2/4 flex flex-col">
                <label :for="`link-name-${n}`">Link</label>
                <div class="w-full flex">
                  <input placeholder="ex.: https://www.google.com" class="rounded-l bg-white p-2 w-full" type="text" :id="`link-name-${n}`" v-model="links[n].name"/>
                  <button class="rounded-r bg-white py-2 px-4" :value="`link-${n}`" @click="removeLink">
                    <Trash/>
                  </button>
                </div>
              </div>
            </div>
          </li>
          <li class="flex align-center justify-between py-2 px-4 rounded bg-stone-400 text-white" @click="addLink">Add new link <AddIcon/></li>
        </ul>
      </div>
    </template>
    <template v-slot:item.4>
      <div class="flex flex-col align-center justify-center gap-8">
        <h3 class="font-semibold text-xl font-regular">Audio files</h3>
        <p class="w-[80%] text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vulputate ut odio vel scelerisque.
          Quisque condimentum, urna id dapibus dictum, dui mauris lacinia lacus, eget gravida diam sapien ac ante.
          Phasellus tincidunt ligula ac tristique pretium. Quisque rutrum porta mi, in accumsan sem facilisis a.</p>
        <ul class="flex flex-wrap gap-4 w-[80%] align-center">
          <li v-for="(audio, n) in audioFiles" :key="audio.file.name" class="w-full flex gap-4 justify-between break-all">
            <div class="flex gap-4 align-center">
              <audio controls :src="audio.url"></audio>
              <p>{{audio.file.name}}</p>
            </div>
            <div class="flex gap-2 px-3 align-center">
              <label :for="`audio-${n}`" :id="`label-audio-${n}`" class="flex flex-col align-center justify-center label inline-block rounded cursor-pointer flex flex-col align-center p-1 h-fit" style="border: #00000099 solid 1px">
                <Update />
                <input class="bg-sky-600 w-12 h-12" :id="`audio-${n}`" type="file" @change="addAudio" accept="audio/*"/>
              </label>
              <button class="p-1 rounded h-fit" :value="`audio-${n}`" @click="removeAudio" style="border: #00000099 solid 1px">
                <Trash/>
              </button>
            </div>
          </li>
          <li class="w-full">
            <label :for="`audio-${audioFiles.length}`" :id="`label-audio-${audioFiles.length}`" class="mt-4 flex align-center justify-between py-2 px-4 rounded bg-stone-400 text-white">
              Add a file
              <AddIcon class="cursor-pointer"/>
              <input :id="`audio-${audioFiles.length}`" type="file" @change="addAudio" accept="audio/*"/>
            </label>
          </li>
        </ul>
      </div>
    </template>
    <template v-slot:item.5>
      <div class="flex flex-col align-center justify-center gap-8 mb-8">
        <h3 class="font-semibold text-xl font-regular">Recap</h3>
        <p class="w-[80%] text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vulputate ut odio vel scelerisque.
          Quisque condimentum, urna id dapibus dictum, dui mauris lacinia lacus, eget gravida diam sapien ac ante.
          Phasellus tincidunt ligula ac tristique pretium. Quisque rutrum porta mi, in accumsan sem facilisis a.</p>
        <div class="flex flex-col flex-wrap gap-4 w-[80%]">
          <v-card>
            <v-card-title class="px-4 py-4" style="border-bottom: #0f172a solid 1px">Instrument type</v-card-title>
            <div class="flex align-center gap-8 p-6">
              <img class="rounded w-[50px] h-[50px] object-cover" alt="instrument-pic" src="@/assets/images/DSC3566_a4798d69-8980-44b4-afe4-cce077825676.webp"/>
              <p>{{selectedType}}</p>
            </div>
          </v-card>
          <v-card>
            <v-card-title class="px-4 py-4" style="border-bottom: #0f172a solid 1px">Instrument data</v-card-title>
            <v-card-item>
              <ul>
                <li class="flex align-center pb-2" style="border-bottom: #94a3b8 solid 1px">
                  <p class="w-[175px] inline-block">Immagini</p>
                  <div class="flex gap-2 pb-2">
                    <img v-if="picsFiles.length > 0" :id="img.file.name" :src="img.url" alt="instrument-photo" class="w-[50px] h-[50px] object-cover rounded" v-for="img in picsFiles"/>
                    <p v-else class="inline-block">No pictures were provided</p>
                  </div>
                </li>
                <li v-for="(value, key) in instrumentMap" :key="key" style="border-bottom: #94a3b8 solid 1px" class="py-2">
                  <p class="w-[175px] inline-block">{{propertyName(value[0], '-')}}</p>
                  <p class="inline-block">{{value[1]}}</p>
                </li>
              </ul>
            </v-card-item>
          </v-card>
          <v-card>
            <v-card-title class="px-4 py-4" style="border-bottom: #0f172a solid 1px">Video links</v-card-title>
            <v-card-item>
            <ul>
              <li v-if="links.length > 0" v-for="link in links" :key="link.name" class="flex gap-8 py-2" style="border-bottom: #94a3b8 solid 1px">
                <NuxtLink :to="link.name" target="_blank">{{link.display}} <span class="text-sm">({{link.name}})</span></NuxtLink>
              </li>
              <li v-else>No links were provided</li>
            </ul>
            </v-card-item>
          </v-card>
          <v-card>
            <v-card-title class="px-4 py-4" style="border-bottom: #0f172a solid 1px">Audio files</v-card-title>
            <v-card-item>
            <ul>
              <li v-if="audioFiles.length > 0" v-for="audio in audioFiles" :key="audio.file.name" style="border-bottom: #94a3b8 solid 1px" class="flex gap-8 py-2 align-center">
                <audio controls :src="audio.url"></audio>
                <p class="text-sm">({{audio.file.name}})</p>
              </li>
              <li v-else>No audio files were provided</li>
            </ul>
            </v-card-item>
          </v-card>
        </div>
      </div>
    </template>
    <template v-slot:next>
      <button v-if="selectedStepper < 5" @click="next" type="button" class="rounded px-4 py-2 bg-gray-200 hover:bg-gray-300">Next &rarr;</button>
      <button v-else-if="selectedStepper >= 5 && !disableButton" form="instrument-data" type="submit" class="rounded px-4 py-2 bg-gray-200 hover:bg-gray-300">Submit &rarr;</button>
      <button v-else type="button" class="rounded px-4 py-2 bg-gray-200" disabled>
        <v-progress-circular size="15" indeterminate="disable-shrink"></v-progress-circular>
      </button>
    </template>
    <div class="w-[50%] mx-auto px-8 py-4 mb-4 bg-red-500 rounded text-white" style="border: #fca5a5 solid 1px" v-if="errorMessage !== ''">
      {{errorMessage}}
    </div>
  </v-stepper>
</template>

<style scoped lang="scss">

</style>