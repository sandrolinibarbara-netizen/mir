<script setup lang="ts">

  definePageMeta({
    layout: 'backoffice',
    middleware: ['backoffice']
  });

  type Category = {
    name: string,
    src: string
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
  console.log(types);

  const selectedStepper = ref(1);
  const errorMessage = ref('');

  const selectedCategory = ref('');
  const typesList = ref<any>([]);

  const selectedType = ref();

  const picsFiles = ref([]);
  const audioFiles = ref([]);
  const links = ref([]);

  // instruments data refs
  const electricGuitar = ref({
    nome: '',
    anno: '',
    paletta: '',
    manico: '',
    tavola: '',
    meccaniche: '',
    binding: '',
    battipenna: '',
    cordiera: '',
    corde: '',
    diapason: '',
    pickup: '',
    tastiera: '',
    vernice: '',
    bio: ''
  });
  let electricGuitarMap;
  const violin = ref({
    nome: '',
    anno: '',
    fondo: '',
    fasce: '',
    tavola: '',
    misure: '',
    'larghezza-superiore': '',
    'larghezza-centrale': '',
    'larghezza-inferiore': '',
    etichetta: '',
    diapason: '',
    ponticello: '',
    vernice: '',
    bio: ''
  });
  let violinMap;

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
          console.log(typesList.value)
      })
    } else if(e.currentTarget.value === 'Plucked Instrument') {
      types.value.forEach(el => {
        if(el.name && el.category.name === 'Plucked Instrument') typesList.value.push(el.name);
        console.log(typesList.value)
      })
    }
  }

  function clearError() {
    errorMessage.value = '';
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

    } else if(selectedStepper.value === 5 && selectedType.value === 'Electric Guitar') {
      electricGuitarMap = new Map(Object.entries(electricGuitar.value))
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

  function generateNewInput(e) {
    const picsFilesPosition = Number(e.target.id.split('-')[1])
    const labelInput = document.getElementById('label-' + e.target.id);
    while(labelInput?.firstChild) {
      labelInput.removeChild(labelInput.lastChild)
    }
    labelInput.classList.remove('px-8', 'py-2')
    const imagePreview = document.createElement('img');
    imagePreview.classList.add('rounded', 'w-[200px]', 'h-[200px]', 'object-cover');
    imagePreview.setAttribute('id', 'preview-' + e.target.id);
    imagePreview.setAttribute('alt', 'user-' + e.target.id);
    labelInput.append(imagePreview)
    const [file] = e.target.files;
    if(picsFilesPosition <= picsFiles.value.length) {
      picsFiles.value[picsFilesPosition - 1] = file
    } else {
      picsFiles.value.push(file);
    }
    imagePreview?.setAttribute('src', URL.createObjectURL(file));
  }

  function generateNewInputAudio(e) {
    const audioFilesPosition = Number(e.target.id.split('-')[1])
    const labelInput = document.getElementById('label-' + e.target.id);
    while(labelInput?.firstChild) {
      labelInput.removeChild(labelInput.lastChild)
    }
    labelInput?.classList.add('break-all')
    const [file] = e.target.files;
    if(audioFilesPosition <= audioFiles.value.length) {
      audioFiles.value[audioFilesPosition - 1] = file
    } else {
      audioFiles.value.push(file);
    }
    labelInput.textContent = file.name;
  }

  function generateNewLink() {
    links.value.push('')
  }

  const linksArrLength = computed(() => {
    if(links.value.length === 0 || links.value.length === 1) {
      return 1;
    } else {
      return links.value.length
    }
  })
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
        <v-select v-model="selectedType" :items="typesList" :disabled="typesList.length === 0" class="w-[200px]" @update:modelValue="clearError"></v-select>
      </div>
    </template>
    <template v-slot:item.2>
      <div class="flex flex-col align-center justify-center gap-8">
          <h3 class="font-semibold text-xl font-regular">Instrument pictures</h3>
          <p class="w-[80%] text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vulputate ut odio vel scelerisque.
            Quisque condimentum, urna id dapibus dictum, dui mauris lacinia lacus, eget gravida diam sapien ac ante.
            Phasellus tincidunt ligula ac tristique pretium. Quisque rutrum porta mi, in accumsan sem facilisis a.</p>
        <div class="flex flex-wrap gap-4">
          <div v-for="n in picsFiles.length + 1" :key="`pic-${n}`">
          <label :for="`pic-${n}`" :id="`label-pic-${n}`" class="w-[200px] h-[200px] flex flex-col align-center justify-center label inline-block bg-sky-200 rounded px-8 py-2 cursor-pointer flex flex-col align-center" style="border:#0ea5e9 dashed 2px">
            <Upload width="48px" height="48px"/>
            Choose a photo
          </label>
          <input :id="`pic-${n}`" type="file" @change="generateNewInput"/>
          </div>
        </div>
        <div v-if="selectedType === 'Electric Guitar'" class="w-[80%] flex flex-col align-center justify-center gap-8">
            <h3 class="font-semibold text-xl font-regular">Instrument data</h3>
            <p class="text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vulputate ut odio vel scelerisque.
              Quisque condimentum, urna id dapibus dictum, dui mauris lacinia lacus, eget gravida diam sapien ac ante.
              Phasellus tincidunt ligula ac tristique pretium. Quisque rutrum porta mi, in accumsan sem facilisis a.</p>

          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="name" class="flex flex-col gap-1 w-[50%]">Nome
              <input id="name" type="text" class="rounded bg-white p-2" v-model="electricGuitar.nome"/>
            </label>
            <label for="year" class="flex flex-col gap-1 w-[50%]">Anno di costruzione
              <input id="year" type="text" class="rounded bg-white p-2" v-model="electricGuitar.anno"/>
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
              <input id="board" type="tel" class="rounded bg-white p-2" v-model="electricGuitar.tavola"/>
            </label>
            <label for="mech" class="flex flex-col gap-1 w-[50%]">Meccaniche
              <input id="mech" type="email" class="rounded bg-white p-2" v-model="electricGuitar.meccaniche"/>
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
            <label for="diapason" class="flex flex-col gap-1 w-[50%]">Diapason
              <input id="diapason" type="text" class="rounded bg-white p-2" v-model="electricGuitar.diapason"/>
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
              <input id="varnish" type="text" class="rounded bg-white p-2" v-model="electricGuitar.vernice"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 mb-8 w-full">
            <label for="bio" class="flex flex-col gap-1 w-full">Bio
              <textarea id="bio" type="text" class="rounded bg-white p-2" v-model="electricGuitar.bio"/>
            </label>
          </div>
        </div>
        <div v-else class="w-[80%] flex flex-col align-center justify-center gap-8">
          <h3 class="font-semibold text-xl font-regular">Instrument data</h3>
          <p class="text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vulputate ut odio vel scelerisque.
            Quisque condimentum, urna id dapibus dictum, dui mauris lacinia lacus, eget gravida diam sapien ac ante.
            Phasellus tincidunt ligula ac tristique pretium. Quisque rutrum porta mi, in accumsan sem facilisis a.</p>

          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="name" class="flex flex-col gap-1 w-[50%]">Nome
              <input id="name" type="text" class="rounded bg-white p-2" v-model="violin.nome"/>
            </label>
            <label for="year" class="flex flex-col gap-1 w-[50%]">Anno di costruzione
              <input id="year" type="text" class="rounded bg-white p-2" v-model="violin.anno"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="varnish" class="flex flex-col gap-1 w-[50%]">Vernice
              <input id="varnish" type="text" class="rounded bg-white p-2" v-model="violin.vernice"/>
            </label>
            <label for="board" class="flex flex-col gap-1 w-[50%]">Tavola
              <input id="board" type="text" class="rounded bg-white p-2" v-model="violin.tavola"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="bottom" class="flex flex-col gap-1 w-[50%]">Fondo
              <input id="bottom" type="tel" class="rounded bg-white p-2" v-model="violin.fondo"/>
            </label>
            <label for="head" class="flex flex-col gap-1 w-[50%]">Fasce a testa
              <input id="head" type="email" class="rounded bg-white p-2" v-model="violin.fasce"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="measurements" class="flex flex-col gap-1 w-[50%]">Misure
              <input id="measurements" type="text" class="rounded bg-white p-2" v-model="violin.misure"/>
            </label>
            <label for="width-top" class="flex flex-col gap-1 w-[50%]">Larghezza superiore
              <input id="width-top" type="text" class="rounded bg-white p-2" v-model="violin.larghezzaS"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="width-central" class="flex flex-col gap-1 w-[50%]">Larghezza centrale
              <input id="width-central" type="text" class="rounded bg-white p-2" v-model="violin.larghezzaC"/>
            </label>
            <label for="width-bottom" class="flex flex-col gap-1 w-[50%]">Larghezza inferiore
              <input id="width-bottom" type="text" class="rounded bg-white p-2" v-model="violin.larghezzaI"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="brand" class="flex flex-col gap-1 w-[50%]">Etichetta
              <input id="brand" type="text" class="rounded bg-white p-2" v-model="violin.etichetta"/>
            </label>
            <label for="diapason" class="flex flex-col gap-1 w-[50%]">Diapason
              <input id="diapason" type="text" class="rounded bg-white p-2" v-model="violin.diapason"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="bridge" class="flex flex-col gap-1 w-[50%]">Ponticello
              <input id="bridge" type="text" class="rounded bg-white p-2" v-model="violin.ponticello"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 mb-8 w-full">
            <label for="bio" class="flex flex-col gap-1 w-full">Bio
              <textarea id="bio" type="text" class="rounded bg-white p-2" v-model="violin.bio"/>
            </label>
          </div>
        </div>
      </div>
    </template>
    <template v-slot:item.3>
      <div class="flex flex-col align-center justify-center gap-8">
        <h3 class="font-semibold text-xl font-regular">Video links</h3>
        <p class="w-[80%] text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vulputate ut odio vel scelerisque.
          Quisque condimentum, urna id dapibus dictum, dui mauris lacinia lacus, eget gravida diam sapien ac ante.
          Phasellus tincidunt ligula ac tristique pretium. Quisque rutrum porta mi, in accumsan sem facilisis a.</p>
        <div class="flex flex-col gap-2 w-[80%]">
          <div v-for="n in linksArrLength" class="flex flex-col gap-2">
            <input placeholder="ex.: https://www.google.com" class="rounded bg-white p-2" type="text" :id="`link-${n}`" v-model="links[n-1]"/>
          </div>
          <div class="flex align-center justify-between p-2 rounded bg-stone-400 text-white" @click="generateNewLink">Add new link <AddIcon/></div>
        </div>
      </div>
    </template>
    <template v-slot:item.4>
      <div class="flex flex-col align-center justify-center gap-8">
        <h3 class="font-semibold text-xl font-regular">Audio files</h3>
        <p class="w-[80%] text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vulputate ut odio vel scelerisque.
          Quisque condimentum, urna id dapibus dictum, dui mauris lacinia lacus, eget gravida diam sapien ac ante.
          Phasellus tincidunt ligula ac tristique pretium. Quisque rutrum porta mi, in accumsan sem facilisis a.</p>
        <div class="flex flex-wrap gap-4">
          <div v-for="n in audioFiles.length + 1" :key="`audio-${n}`">
            <label :for="`audio-${n}`" :id="`label-audio-${n}`" class="w-[200px] h-[200px] flex flex-col align-center justify-center label inline-block bg-sky-200 rounded px-8 py-2 cursor-pointer flex flex-col align-center" style="border:#0ea5e9 dashed 2px">
              <Upload width="48px" height="48px"/>
              Choose a file
            </label>
            <input :id="`audio-${n}`" type="file" @change="generateNewInputAudio"/>
          </div>
        </div>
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
              <li class="flex align-center gap-8 pb-2" style="border-bottom: #94a3b8 solid 1px">
                <p>Immagini</p>
                <div class="flex gap-2">
                  <img :id="img.name" :src="fileObjectURL(img)" alt="instrument-photo" class="w-[50px] h-[50px] object-cover rounded" v-for="img in picsFiles"/>
                </div>
              </li>
              <li v-for="(value, key) in electricGuitarMap" :key="key" class="flex gap-8 py-2" style="border-bottom: #94a3b8 solid 1px">
                <p>{{propertyName(value[0])}}</p>
                <p>{{value[1]}}</p>
              </li>
            </ul>
            <ul v-if="selectedType === 'Violin'">
              <li class="flex align-center gap-8" style="border-bottom: #94a3b8 solid 1px">
                <p>Immagini</p>
                <div class="flex gap-2 pb-2">
                  <img :id="img.name" :src="fileObjectURL(img)" alt="instrument-photo" class="w-[50px] h-[50px] object-cover rounded" v-for="img in picsFiles"/>
                </div>
              </li>
                <li v-for="(value, key) in violinMap" :key="key" style="border-bottom: #94a3b8 solid 1px" class="flex gap-8 py-2">
                  <p>{{propertyName(value[0])}}</p>
                  <p>{{value[1]}}</p>
                </li>
            </ul>
            </v-card-item>
          </v-card>
          <v-card>
            <v-card-title class="px-4 py-4" style="border-bottom: #0f172a solid 1px">Video links</v-card-title>
            <v-card-item>
            <ul>
              <li v-for="link in links" :key="link" class="flex gap-8 py-2" style="border-bottom: #94a3b8 solid 1px">
                <p>{{link}}</p>
              </li>
            </ul>
            </v-card-item>
          </v-card>
          <v-card>
            <v-card-title class="px-4 py-4" style="border-bottom: #0f172a solid 1px">Audio files</v-card-title>
            <v-card-item>
            <ul>
              <li v-for="audio in audioFiles" :key="audio.name" style="border-bottom: #94a3b8 solid 1px" class="flex gap-8 py-2">
                <p>{{audio.name}}</p>
              </li>
            </ul>
            </v-card-item>
          </v-card>
        </div>
      </div>
    </template>
    <template v-slot:next>
      <button v-if="selectedStepper < 5" @click="next" type="button" class="rounded px-4 py-2 bg-gray-200 hover:bg-gray-300">Next &rarr;</button>
      <button v-else form="personal-data" type="submit" class="rounded px-4 py-2 bg-gray-200 hover:bg-gray-300">Submit &rarr;</button>
    </template>
    <div class="w-[50%] mx-auto px-8 py-4 mb-4 bg-red-500 rounded text-white" style="border: #fca5a5 solid 1px" v-if="errorMessage !== ''">
      {{errorMessage}}
    </div>
  </v-stepper>
</template>

<style scoped lang="scss">

</style>