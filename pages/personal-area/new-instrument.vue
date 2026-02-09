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
            categoriesArr.push({name: el.category.name, src : new URL(`@/assets/images/chitarra_sceltastrum.jpg`, import.meta.url).href})
          } else if(el.category.name === 'Bowed String Instrument / Bow') {
            categoriesArr.push({name: el.category.name, src : new URL(`@/assets/images/violino-arco.webp`, import.meta.url).href})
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
    'year-of-construction': '',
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
    if(e.currentTarget.value === 'Bowed String Instrument / Bow') {
      types.value.forEach(el => {
          if(el.name && el.category.name === 'Bowed String Instrument / Bow') typesList.value.push(el.name);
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
    disableButton.value = true;
    if(selectedStepper.value === 1 && (selectedCategory.value === '' || !selectedType.value)) {
      errorMessage.value = 'Please choose both the category and the type of the instrument you want to add.';
      disableButton.value = false;
      return;
    }
    if (selectedStepper.value < 5) {
      selectedStepper.value += 1;
    }
    if(selectedStepper.value === 5) {
      instrumentMap = mapInstrument(chosenType())
    }
    disableButton.value = false;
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
    return instrumentMap;
  }

  function addPic(e) {
    clearError();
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
    clearError();
    const input = document.getElementById('pic-' + Number(e.target.id.split('-')[1]));
    if(picsFiles.value.length >= 6 || input.files.length > 6 || picsFiles.value.length + input.files.length > 6) {
      errorMessage.value = 'Only 6 images per instrument are allowed.';
      return;
    }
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
    if(audioFiles.value.length >= 3) {
      errorMessage.value = 'Only 3 audio files per instrument are allowed.';
      return;
    }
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

  function admitsFloats(e, key) {
    if(((selectedType.value === 'Violin' || selectedType.value === 'Viola' || selectedType.value === 'Cello' || selectedType.value === 'Double Bass')
            && (key !== 'name' && key !== 'model' && key !== 'wood' && key !== 'varnish' && key !== 'sound' && key !== 'year-of-construction'))
            || (selectedType.value === 'Bow' && (key === 'length-of-stick' || key === 'diameter-of-the-ivory-circles' || key === 'diameter-of-the-mother-of-pearl-eyes'))) {
      console.log(chosenType()[key])
      if(!chosenType()[key]) {
        ['e', 'E', '+', '-', '.', ',', '0'].includes(e.key) && e.preventDefault();
      } else if(Number(chosenType()[key].toString() + e.key) > 10000) {
        e.preventDefault();
      } else if(chosenType()[key].toString().split('.').length === 2 || chosenType()[key].toString().split(',').length === 2) {
        ['e', 'E', '+', '-', '.', ',', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].includes(e.key) && e.preventDefault();
      } else {
        ['e', 'E', '+', '-', ','].includes(e.key) && e.preventDefault();
      }
    } else if(((selectedType.value === 'Violin' || selectedType.value === 'Viola' || selectedType.value === 'Cello' || selectedType.value === 'Double Bass' || selectedType.value === 'Bow')
            && key === 'year-of-construction')
        || ((selectedType.value === 'Electric Guitar' || selectedType.value === 'Acoustic Guitar') && key === 'year')) {
      if(Number(chosenType()[key].toString() + e.key) > new Date().getFullYear()) {
        errorMessage.value = "The instrument's year of construction cannot be greater than the current year."
        e.preventDefault();
      } else {
        ['e', 'E', '+', '-', '.', ','].includes(e.key) && e.preventDefault()
      }
    }
  }

  function calcStep(key) {
    if(((selectedType.value === 'Violin' || selectedType.value === 'Viola' || selectedType.value === 'Cello' || selectedType.value === 'Double Bass')
        && (key !== 'name' && key !== 'model' && key !== 'wood' && key !== 'varnish' && key !== 'sound' && key !== 'year-of-construction'))
    || (selectedType.value === 'Bow' && (key === 'length-of-stick' || key === 'diameter-of-the-ivory-circles' || key === 'diameter-of-the-mother-of-pearl-eyes'))) {
      return 0.1
    }
    return 1;
  }

  async function submit() {
    disableButton.value = true;
    if(chosenType().name === '') {
      errorMessage.value = 'You must provide a name for the instrument.';
      disableButton.value = false;
      return;
    }

    if(links.value[0]) {
      let error = false;
      links.value.forEach(el => {
        if(el.display === "") {
          errorMessage.value = 'The links you provide must have a title';
          return;
        }
      })
      if(error) {
        disableButton.value = false;
        return;
      }
    }

    if(!picsFiles.value[0]) {
      errorMessage.value = 'You must provide at least one picture.';
      disableButton.value = false;
      return;
    } else {
      let error = false;
      picsFiles.value.forEach(el => {
        if(el.file.size > 1048576 || (el.file.type !== "image/webp" && el.file.type !== "image/png" && el.file.type !== "image/png" && el.file.type !== "image/jpeg")) {
          errorMessage.value = 'Please upload images that respect the given size or format';
          return;
        }
      })
      if(error) {
        disableButton.value = false;
        return;
      }
    }

    if((chosenType().year === '' || chosenType().year === undefined) && (chosenType()['year-of-construction'] === '' || chosenType()['year-of-construction'] === undefined)) {
      errorMessage.value = 'You must provide the instrument\'s year of construction.';
      disableButton.value = false;
      return;
    }

    if(currentUser.value.role === 'Constructor' && (selectedType.value === 'Violin' || selectedType.value === 'Viola' || selectedType.value === 'Cello' || selectedType.value === 'Double Bass')) {
      const bowedInstruments = userData.value.instruments.filter(el => el.type.name === ('Violin' || 'Viola' || 'Cello' || 'Double Bass'));
      const instrumentYears: number[] = [];
      let error = false;
      const yearsCount = {};
      bowedInstruments.forEach(el => instrumentYears.push(el.yearOfConstruction));
      instrumentYears.forEach(el => {
        if (!yearsCount[el]) {
          yearsCount[el] = 1
        } else {
          yearsCount[el]++
        }
      })

      const map = new Map(Object.entries(yearsCount));
      for (let [key, value] of map.entries()) {
        if(chosenType()['year-of-construction'] === key && value as number > 9) {
          errorMessage.value = 'You have already uploaded 10 bowed instruments for the year ' + key + '.';
          error = true;
          return;
        }
      }
      if(error) {
        disableButton.value = false;
        return;
      }
    }

    if(currentUser.value.role === 'Constructor' && selectedType.value === 'Bow') {
      const bows = userData.value.instruments.filter(el => el.type.name === 'Bow');
      const instrumentYears: number[] = [];
      const yearsCount = {};
      let error = false;
      bows.forEach(el => instrumentYears.push(el.yearOfConstruction));
      instrumentYears.forEach(el => {
        if (!yearsCount[el]) {
          yearsCount[el] = 1
        } else {
          yearsCount[el]++
        }
      })

      const map = new Map(Object.entries(yearsCount));
      for (let [key, value] of map.entries()) {
        if(chosenType()['year-of-construction'] === key && value as number > 79) {
          errorMessage.value = 'You have already uploaded 80 bows for the year ' + key + '.'
          return;
        }
      }
      if(error) {
        disableButton.value = false;
        return;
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
  <div v-if="status === 'pending'" class="text-9xl text-h-orange flex align-center justify-center pt-32 font-regular">
    <Loader/>
  </div>
  <v-stepper v-else editable v-model="selectedStepper" :items="['Instrument type', 'Data and photo', 'Video links', 'Audio files', 'Recap']" bg-color="#EFEFEF" class="w-[100%] m-auto py-12 large">
    <template v-slot:item.1>
      <div class="flex flex-col align-center justify-center gap-8">
        <h3 class="font-semibold text-xl font-regular">Instrument category info</h3>
        <p class="w-[80%] text-sm">Choose the category and then select the type of tool from the dropdown menu.</p>
        <div class="flex align-center justify-center w-full gap-4">
          <div v-for="category in types[0].categories" :key="category.name" class="flex flex-col gap-4 align-center w-[40%]">
            <button type="button" :value="`${category.name}`" @click="selectCategory" :class="`rounded ${selectedCategory === category.name ? 'active' : ''}`">
            <img alt="guitar" :src="`${category.src}`" class="w-full rounded"/>
            </button>
              <p>{{category.name}}</p>
          </div>
        </div>
        <v-select v-if="selectedCategory !== ''" v-model="selectedType" :items="typesList" :disabled="typesList.length === 0" class="w-[250px]" @update:modelValue="addType" label="Select an instrument"></v-select>
      </div>
    </template>
    <template v-slot:item.2>
      <div class="flex flex-col align-center justify-center gap-8">
        <h3 class="font-semibold text-xl font-regular">Instrument pictures</h3>
        <p class="w-[80%] text-sm">Choose up to a <strong>maximum of 6 images</strong> of your instrument. Make sure they are of the highest possible quality to best showcase your instrument on MIR.
        </p>
        <p class="w-[80%] text-start text-sm px-4 py-3 border bg-red-200 border-red-500 rounded">Images must be <strong>less than 1Mb</strong>. Accepted formats: <strong>.webp, .png, .jpg</strong></p>

        <ul class="flex flex-wrap gap-4">
          <li v-for="(pic, n) in picsFiles" :key="pic.file.name">
            <label :for="`pic-${n}`" :id="`label-pic-${n}`" class="relative w-[200px] h-[200px] flex flex-col align-center justify-center label inline-block rounded cursor-pointer flex flex-col align-center">
              <img :src="pic.url" :id="`preview-pic-${n}`" class="rounded w-[200px] h-[200px] object-cover" :alt="pic.file.name"/>
              <span class="absolute top-0 right-0 mt-2 mr-2">
                <button type="button" class="bg-slate-50 rounded p-1" :value="`pic-${n}`" @click="removePic">
                  <Trash/>
                </button>
              </span>
            </label>
          <input :id="`pic-${n}`" type="file" @change="addPic" accept=".png, .jpg, .jpeg, .webp"/>
          </li>
          <li>
            <label :for="`pic-${picsFiles.length}`" :id="`label-pic-${picsFiles.length}`" class="w-[200px] h-[200px] flex flex-col align-center justify-center label inline-block bg-sky-200 rounded px-8 py-2 cursor-pointer flex flex-col align-center" style="border:#0ea5e9 dashed 2px">
              <Upload width="48px" height="48px"/>
              Choose a photo
            </label>
            <input :id="`pic-${picsFiles.length}`" type="file" @change="addMultiPic" accept="image/*" multiple/>
          </li>
        </ul>
        <form @submit.prevent="submit()" id="instrument-data" class="w-[80%] flex flex-col align-center justify-center gap-8 shrink-0">
          <h3 class="font-semibold text-xl font-regular mt-4">Instrument data</h3>
          <p class="w-full text-sm px-4 py-3 border bg-red-200 border-red-500 rounded">Measures must be written in <strong>millimeters</strong></p>

          <div v-if="selectedType" class="flex gap-[4%] w-full flex-wrap overflow-auto">
            <label v-for="key in mapInstrument(chosenType(), true)" :key="key[0]" :for="key" class="flex flex-col gap-1 w-[48%] mt-4">
              <span>
                <span>{{key[0] === 'name' ? 'Type' : propertyName(key[0], '-')}}</span>
                <span v-if="
                  ((selectedType === 'Violin' || selectedType === 'Viola' || selectedType === 'Cello' || selectedType === 'Double Bass')
                  && (key[0] !== 'name' && key[0] !== 'year-of-construction' && key[0] !== 'model' && key[0] !== 'wood' && key[0] !== 'varnish' && key[0] !== 'sound'))
                  || (selectedType === 'Bow' && (key[0] === 'length-of-stick' || key[0] === 'diameter-of-the-ivory-circles' || key[0] === 'diameter-of-the-mother-of-pearl-eyes'))
                "> (mm)</span>
              </span>
              <input v-if="((selectedType === 'Violin' || selectedType === 'Viola' || selectedType === 'Cello' || selectedType === 'Double Bass')
                  && (key[0] !== 'name' && key[0] !== 'model' && key[0] !== 'wood' && key[0] !== 'varnish' && key[0] !== 'sound'))
                  || (selectedType === 'Bow' && (key[0] === 'length-of-stick' || key[0] === 'diameter-of-the-ivory-circles' || key[0] === 'diameter-of-the-mother-of-pearl-eyes' || key[0] === 'year-of-construction'))
                  || ((selectedType === 'Electric Guitar' || selectedType === 'Acoustic Guitar') && key[0] === 'year')"
                  :id="key[0]" type="number" class="rounded bg-white p-2" v-model="chosenType()[key[0]]" @keydown="(e) => admitsFloats(e, key[0])" :step="calcStep(key[0])"
                  @input="clearError"/>
              <input v-else :id="key[0]" type="text" class="rounded bg-white p-2" v-model="chosenType()[key[0]]" @input="clearError"/>
            </label>
            <label v-if="selectedType" for="bio" class="flex flex-col gap-1 w-full mt-4">Info
              <textarea @input="clearError" id="bio" type="text" class="rounded bg-white p-2 h-[200px]" v-model="chosenType()['info']"/>
            </label>
          </div>
        </form>
      </div>
    </template>
    <template v-slot:item.3>
      <div class="flex flex-col align-center justify-center gap-8">
        <h3 class="font-semibold text-xl font-regular">Video links</h3>
        <p class="w-[80%] text-sm">Add links to videos where your instrument can be seen and heard.</p>
        <ul class="flex flex-col gap-2 w-[80%]">
          <li v-for="(link, n) in links" class="flex" :key="`link-${n}`">
            <div class="flex gap-2 w-full">
              <div class="w-2/4">
                <label :for="`link-display-${n}`">Name to display (*)</label>
                <input placeholder="ex.: J.S. Bach: Partita for Violin Solo No. 1 in B Minor, BWV 1002 (@Barbican Centre, London - 26/10/2014)" class="rounded bg-white p-2 w-full" type="text" :id="`link-display-${n}`" v-model="links[n].display"/>
              </div>
              <div class="w-2/4 flex flex-col">
                <label :for="`link-name-${n}`">Link (*)</label>
                <div class="w-full flex">
                  <input placeholder="ex.: https://www.google.com" class="rounded-l bg-white p-2 w-full" type="text" :id="`link-name-${n}`" v-model="links[n].name"/>
                  <button type="button" class="rounded-r bg-white py-2 px-4" :value="`link-${n}`" @click="removeLink">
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
        <p class="w-[80%] text-sm">Upload <strong>up to 3</strong> audio files where the sound of your instrument is best showcased. </p>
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
              <button type="button" class="p-1 rounded h-fit" :value="`audio-${n}`" @click="removeAudio" style="border: #00000099 solid 1px">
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
        <p class="w-[80%] text-sm">
          Check the information and uploaded materials before requesting publication on MIR.<br/>
          Submitting the instrument will start its approval procedure. It may therefore happen that you will have to change
          some data or some files, so that they will respect MIR standards.<br/>
          When MIR approves your instrument, you will be granted
          the permission to publish it.<br/>
          <em><strong>Please remember that you will not be able to update the instrument's data or files after its publishing.</strong></em>
        </p>
        <div class="flex flex-col flex-wrap gap-4 w-[80%]">
          <v-card>
            <v-card-title class="px-4 py-4" style="border-bottom: #0f172a solid 1px">Instrument type</v-card-title>
            <div class="flex align-center gap-8 p-6">
              <img v-if="selectedCategory === 'Plucked Instrument'" class="rounded w-[50px] h-[50px] object-cover" alt="instrument-pic" src="@/assets/images/chitarra_sceltastrum.jpg"/>
              <img v-else class="rounded w-[50px] h-[50px] object-cover" alt="instrument-pic" src="@/assets/images/violino-arco.webp"/>
              <p>{{selectedType}}</p>
            </div>
          </v-card>
          <v-card>
            <v-card-title class="px-4 py-4" style="border-bottom: #0f172a solid 1px">Instrument data</v-card-title>
            <v-card-item>
              <ul>
                <li class="flex align-center pb-2" style="border-bottom: #94a3b8 solid 1px">
                  <p class="w-[175px] inline-block">Pictures</p>
                  <div class="flex gap-2 pb-2">
                    <img v-if="picsFiles.length > 0" :id="img.file.name" :src="img.url" alt="instrument-photo" class="w-[50px] h-[50px] object-cover rounded" v-for="img in picsFiles"/>
                    <p v-else class="inline-block">No pictures were provided</p>
                  </div>
                </li>
                <li v-for="(value, key) in instrumentMap" :key="key" style="border-bottom: #94a3b8 solid 1px" class="py-2">
                  <p class="w-[175px] inline-block">{{value[0] === 'name' ? 'Type' : propertyName(value[0], '-')}}</p>
                  <p class="inline-block">{{value[1] === '' ? '-' : value[1]}}</p>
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
    <div class="w-[50%] mx-auto px-8 py-4 mb-8 bg-red-500 rounded text-white" style="border: #fca5a5 solid 1px" v-if="errorMessage !== ''">
      {{errorMessage}}
    </div>
  </v-stepper>
</template>

<style scoped lang="scss">

</style>