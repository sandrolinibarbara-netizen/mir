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
  const {currentUser} = storeToRefs(userStore);

  if(currentUser.value.role !== 'Constructor' && currentUser.value.role !== 'Collector') {
    navigate('/permission-denied');
  }

  const { data:types, status } = useLazyFetch('/api/instruments/categoriesTypes', {
    transform: (data) => {
      const categoriesArr:Category[] = [];
      data.forEach(el => {
        if(!categoriesArr.includes(el.category.name)) {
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
  const electricGuitar = ref({
    name: '',
    year: '',
    paletta: '',
    manico: '',
    board: '',
    mech: '',
    binding: '',
    battipenna: '',
    cordiera: '',
    corde: '',
    fork: '',
    pickup: '',
    tastiera: '',
    varnish: '',
    bio: '',
    instrumentPics: [],
    instrumentLinks: [],
    instrumentAudios: [],
    type: ''
  });
  let electricGuitarMap;
  const violin = ref({
    name: '',
    year: '',
    bottom: '',
    strips: '',
    board: '',
    measurements: '',
    'top-width': '',
    'central-width': '',
    'bottom-width': '',
    tag: '',
    fork: '',
    bridge: '',
    varnish: '',
    bio: '',
    instrumentPics: [],
    instrumentLinks: [],
    instrumentAudios: [],
    type: ''
  });
  let violinMap;

  const disableButton = ref(false);

  const fileObjectURL = (file: File) => {
    return URL.createObjectURL(file);
  };

  function selectCategory(e) {
    clearError();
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
    }
  }

  const next = () => {
    if(selectedStepper.value === 1 && (selectedCategory.value === '' || !selectedType.value)) {
      errorMessage.value = 'Please choose both the category and the type of the instrument you want to add.';
      return;
    }
    if (selectedStepper.value < 5) {
      selectedStepper.value += 1;
    }
    if(selectedStepper.value === 5 && selectedType.value === 'Violin') {
      violinMap = new Map(Object.entries(violin.value));
      violinMap.delete('instrumentPics');
      violinMap.delete('instrumentAudios');
      violinMap.delete('instrumentLinks');
      violinMap.delete('type');

    } else if(selectedStepper.value === 5 && selectedType.value === 'Electric Guitar') {
      electricGuitarMap = new Map(Object.entries(electricGuitar.value));
      electricGuitarMap.delete('instrumentPics');
      electricGuitarMap.delete('instrumentAudios');
      electricGuitarMap.delete('instrumentLinks');
      electricGuitarMap.delete('type');
    }
  }

  function capitalFirst(str:string) {
    const arr = str.split('');
    const capital = arr[0].toUpperCase();
    arr.shift();
    return capital + arr.join('');
  }

  function propertyName(str:string) {
    const arr = str.split('-');
    const first = capitalFirst(arr[0]);
    if(arr[1]) {
      const second = capitalFirst(arr[1]);
      return first + ' ' + second
    }
    return first;
  }

  function addPic(e) {
    const picsFilesPosition = Number(e.target.id.split('-')[1]);
    const [file] = e.target.files;
    if (picsFilesPosition <= picsFiles.value.length) {
      picsFiles.value[picsFilesPosition] = {file, url: URL.createObjectURL(file)}
    } else {
      picsFiles.value.push({file, url: URL.createObjectURL(file)});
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

  async function submit(type:string) {
    disableButton.value = true;
    switch(type) {
      case 'violin':
        violin.value.instrumentPics = picsFiles.value.map(el => el.file);
        violin.value.instrumentAudios = audioFiles.value.map(el => el.file);
        violin.value.instrumentLinks = links.value;
        await userStore.createInstrument(violin.value);
        break;
      case 'electricGuitar':
        electricGuitar.value.instrumentPics = picsFiles.value.map(el => el.file);
        electricGuitar.value.instrumentAudios = audioFiles.value.map(el => el.file);
        electricGuitar.value.instrumentLinks = links.value;
        await userStore.createInstrument(electricGuitar.value);
        break;
    }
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
        <v-select v-model="selectedType" :items="typesList" :disabled="typesList.length === 0" class="w-[200px]" @update:modelValue="addType"></v-select>
      </div>
    </template>
    <template v-slot:item.2>
      <div class="flex flex-col align-center justify-center gap-8">
          <h3 class="font-semibold text-xl font-regular">Instrument pictures</h3>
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
            <input :id="`pic-${picsFiles.length}`" type="file" @change="addPic" accept="image/*"/>
          </li>
        </ul>
        <form @submit.prevent="submit('electricGuitar')" id="instrument-data" v-if="selectedType === 'Electric Guitar'" class="w-[80%] flex flex-col align-center justify-center gap-8">
            <h3 class="font-semibold text-xl font-regular">Instrument data</h3>
            <p class="text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vulputate ut odio vel scelerisque.
              Quisque condimentum, urna id dapibus dictum, dui mauris lacinia lacus, eget gravida diam sapien ac ante.
              Phasellus tincidunt ligula ac tristique pretium. Quisque rutrum porta mi, in accumsan sem facilisis a.</p>

          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="name" class="flex flex-col gap-1 w-[50%]">Nome
              <input id="name" type="text" class="rounded bg-white p-2" v-model="electricGuitar.name"/>
            </label>
            <label for="year" class="flex flex-col gap-1 w-[50%]">Anno di costruzione
              <input id="year" type="text" class="rounded bg-white p-2" v-model="electricGuitar.year"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="paletta" class="flex flex-col gap-1 w-[50%]">Paletta
              <input id="paletta" type="text" class="rounded bg-white p-2" v-model="electricGuitar.paletta"/>
            </label>
            <label for="manico" class="flex flex-col gap-1 w-[50%]">Manico
              <input id="manico" type="text" class="rounded bg-white p-2" v-model="electricGuitar.manico"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="board" class="flex flex-col gap-1 w-[50%]">Tavola
              <input id="board" type="text" class="rounded bg-white p-2" v-model="electricGuitar.board"/>
            </label>
            <label for="mech" class="flex flex-col gap-1 w-[50%]">Meccaniche
              <input id="mech" type="text" class="rounded bg-white p-2" v-model="electricGuitar.mech"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="binding" class="flex flex-col gap-1 w-[50%]">Binding
              <input id="binding" type="text" class="rounded bg-white p-2" v-model="electricGuitar.binding"/>
            </label>
            <label for="battip" class="flex flex-col gap-1 w-[50%]">Battipenna
              <input id="battip" type="text" class="rounded bg-white p-2" v-model="electricGuitar.battipenna"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="cordiera" class="flex flex-col gap-1 w-[50%]">Cordiera
              <input id="cordiera" type="text" class="rounded bg-white p-2" v-model="electricGuitar.cordiera"/>
            </label>
            <label for="chords" class="flex flex-col gap-1 w-[50%]">Corde
              <input id="chords" type="text" class="rounded bg-white p-2" v-model="electricGuitar.corde"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="fork" class="flex flex-col gap-1 w-[50%]">Diapason
              <input id="fork" type="text" class="rounded bg-white p-2" v-model="electricGuitar.fork"/>
            </label>
            <label for="pickup" class="flex flex-col gap-1 w-[50%]">Pick up
              <input id="pickup" type="text" class="rounded bg-white p-2" v-model="electricGuitar.pickup"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="keys" class="flex flex-col gap-1 w-[50%]">Tastiera
              <input id="keys" type="text" class="rounded bg-white p-2" v-model="electricGuitar.tastiera"/>
            </label>
            <label for="varnish" class="flex flex-col gap-1 w-[50%]">Finitura/Vernice
              <input id="varnish" type="text" class="rounded bg-white p-2" v-model="electricGuitar.varnish"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 mb-8 w-full">
            <label for="bio" class="flex flex-col gap-1 w-full">Info
              <textarea id="bio" type="text" class="rounded bg-white p-2" v-model="electricGuitar.bio"/>
            </label>
          </div>
        </form>
        <form @submit.prevent="submit('violin')" id="instrument-data" v-else-if="selectedType === 'Violin'" class="w-[80%] flex flex-col align-center justify-center gap-8">
          <h3 class="font-semibold text-xl font-regular">Instrument data</h3>
          <p class="text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vulputate ut odio vel scelerisque.
            Quisque condimentum, urna id dapibus dictum, dui mauris lacinia lacus, eget gravida diam sapien ac ante.
            Phasellus tincidunt ligula ac tristique pretium. Quisque rutrum porta mi, in accumsan sem facilisis a.</p>

          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="name" class="flex flex-col gap-1 w-[50%]">Nome
              <input id="name" type="text" class="rounded bg-white p-2" v-model="violin.name"/>
            </label>
            <label for="year" class="flex flex-col gap-1 w-[50%]">Anno di costruzione
              <input id="year" type="text" class="rounded bg-white p-2" v-model="violin.year"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="varnish" class="flex flex-col gap-1 w-[50%]">Vernice
              <input id="varnish" type="text" class="rounded bg-white p-2" v-model="violin.varnish"/>
            </label>
            <label for="board" class="flex flex-col gap-1 w-[50%]">Tavola
              <input id="board" type="text" class="rounded bg-white p-2" v-model="violin.board"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="bottom" class="flex flex-col gap-1 w-[50%]">Fondo
              <input id="bottom" type="text" class="rounded bg-white p-2" v-model="violin.bottom"/>
            </label>
            <label for="head" class="flex flex-col gap-1 w-[50%]">Fasce a testa
              <input id="head" type="text" class="rounded bg-white p-2" v-model="violin.strips"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="measurements" class="flex flex-col gap-1 w-[50%]">Misure
              <input id="measurements" type="text" class="rounded bg-white p-2" v-model="violin.measurements"/>
            </label>
            <label for="width-top" class="flex flex-col gap-1 w-[50%]">Larghezza superiore
              <input id="width-top" type="text" class="rounded bg-white p-2" v-model="violin['top-width']"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="width-central" class="flex flex-col gap-1 w-[50%]">Larghezza centrale
              <input id="width-central" type="text" class="rounded bg-white p-2" v-model="violin['central-width']"/>
            </label>
            <label for="width-bottom" class="flex flex-col gap-1 w-[50%]">Larghezza inferiore
              <input id="width-bottom" type="text" class="rounded bg-white p-2" v-model="violin['bottom-width']"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="brand" class="flex flex-col gap-1 w-[50%]">Etichetta
              <input id="brand" type="text" class="rounded bg-white p-2" v-model="violin.tag"/>
            </label>
            <label for="fork" class="flex flex-col gap-1 w-[50%]">Diapason
              <input id="fork" type="text" class="rounded bg-white p-2" v-model="violin.fork"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="bridge" class="flex flex-col gap-1 w-[50%]">Ponticello
              <input id="bridge" type="text" class="rounded bg-white p-2" v-model="violin.bridge"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 mb-8 w-full">
            <label for="bio" class="flex flex-col gap-1 w-full">Info
              <textarea id="bio" type="text" class="rounded bg-white p-2" v-model="violin.bio"/>
            </label>
          </div>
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
            <ul v-if="selectedType === 'Electric Guitar'">
              <li class="flex align-center pb-2" style="border-bottom: #94a3b8 solid 1px">
                <p class="w-[175px] inline-block">Immagini</p>
                <div class="flex gap-2 pb-2">
                  <img :id="img.file.name" :src="img.url" alt="instrument-photo" class="w-[50px] h-[50px] object-cover rounded" v-for="img in picsFiles"/>
                </div>
              </li>
              <li v-for="(value, key) in electricGuitarMap" :key="key" class="py-2" style="border-bottom: #94a3b8 solid 1px">
                <p class="w-[175px] inline-block">{{propertyName(value[0])}}</p>
                <p class="inline-block">{{value[1]}}</p>
              </li>
            </ul>
            <ul v-if="selectedType === 'Violin'">
              <li class="flex align-center pb-2" style="border-bottom: #94a3b8 solid 1px">
                <p class="w-[175px] inline-block">Immagini</p>
                <div class="flex gap-2 pb-2">
                  <img v-if="picsFiles.length > 0" :id="img.file.name" :src="img.url" alt="instrument-photo" class="w-[50px] h-[50px] object-cover rounded" v-for="img in picsFiles"/>
                  <p v-else class="inline-block">No pictures were provided</p>
                </div>
              </li>
                <li v-for="(value, key) in violinMap" :key="key" style="border-bottom: #94a3b8 solid 1px" class="py-2">
                  <p class="w-[175px] inline-block">{{propertyName(value[0])}}</p>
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
                <NuxtLink :to="link.name">{{link.display}} <span class="text-sm">({{link.name}})</span></NuxtLink>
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