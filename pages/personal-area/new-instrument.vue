<script setup lang="ts">
  definePageMeta({
    layout: 'backoffice',
    middleware: ['backoffice']
  });

  const selectedStepper = ref(1);

  const selectedCategory = ref(0);
  const selectedType = ref()
  const typesList = ref<any>([]);
  const instrumentPics = ref(1);
  const audioFiles = ref(1);
  const links = ref(1);
  const errorMessage = ref('');
  function selectCategory(e) {
    clearError();
    selectedCategory.value = Number(e.currentTarget.value);
    typesList.value = [];
    selectedType.value = undefined;
    if(Number(e.currentTarget.value) === 2) {
      typesList.value.push('Violin');
      typesList.value.push('Viola');
      typesList.value.push('Cello');
      typesList.value.push('Double Bass');
    } else if(Number(e.currentTarget.value) === 1) {
      typesList.value.push('Classical Guitar');
      typesList.value.push('Electric Guitar');
      typesList.value.push('Lute');
      typesList.value.push('Harp');
      typesList.value.push('Mandolin');

    }
  }

  function clearError() {
    errorMessage.value = '';
  }

  const next = () => {
    if(selectedStepper.value === 1 && (selectedCategory.value === 0 || !selectedType.value)) {
      errorMessage.value = 'Please choose both the category and the type of the instrument you want to add.';
      return;
    }
    if (selectedStepper.value < 5) {
      selectedStepper.value += 1;
    }
  }

  function generateNewInput(e) {
    instrumentPics.value += 1;
    const imagePreview = document.getElementById('preview-' + e.target.id);
    const labelInput = document.getElementById('label-' + e.target.id);
    imagePreview?.classList.remove('d-none');
    labelInput?.classList.add('d-none');
    const [file] = e.target.files;
    imagePreview?.setAttribute('src', URL.createObjectURL(file));
  }

  function generateNewInputAudio(e) {
    audioFiles.value += 1;
    const audioPreview = document.getElementById('preview-' + e.target.id);
    const labelInput = document.getElementById('label-' + e.target.id);
    audioPreview?.classList.remove('d-none');
    labelInput?.classList.add('d-none');
    const [file] = e.target.files;
    if(audioPreview) {
      audioPreview.textContent = file.name;
    }
  }

  function generateNewLink(e) {
    links.value += 1;
    const linkButton = document.getElementById(e.target.id);
    linkButton.classList.add('d-none')
  }
</script>

<template>
  <v-stepper editable v-model="selectedStepper" :items="['Instrument type', 'Data and photo', 'Video links', 'Audio files', 'Recap']" bg-color="#EFEFEF" class="w-[100%] m-auto py-12 large">
    <template v-slot:item.1>
      <div class="flex flex-col align-center justify-center gap-8">
        <h3 class="font-semibold text-xl font-regular">Instrument category info</h3>
        <p class="w-[80%] text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vulputate ut odio vel scelerisque.
          Quisque condimentum, urna id dapibus dictum, dui mauris lacinia lacus, eget gravida diam sapien ac ante.
          Phasellus tincidunt ligula ac tristique pretium. Quisque rutrum porta mi, in accumsan sem facilisis a.</p>
        <div class="flex align-center justify-center w-full gap-4">
          <div class="flex flex-col gap-4 align-center w-[40%]">
            <button value="1" @click="selectCategory" :class="`rounded ${selectedCategory === 1 ? 'active' : ''}`">
            <img alt="guitar" src="@/assets/images/pc_main_acoustic_guitars_na_sp.jpg" class="w-full rounded"/>
            </button>
              <p>Plucked Instrument</p>
          </div>
          <div class="flex flex-col gap-4 align-center w-[40%]">
            <button value="2" @click="selectCategory" :class="`rounded ${selectedCategory === 2 ? 'active' : ''}`">
              <img alt="violin" src="@/assets/images/DSC3566_a4798d69-8980-44b4-afe4-cce077825676.webp"/>
            </button>
            <p>Bowed String Instrument</p>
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
          <div v-for="n in instrumentPics" :key="`pic-${n}`">
            <img class="d-none rounded w-[200px] h-[200px] object-cover" alt="instrument-pic" :id="`preview-pic-${n}`" src="#"/>
          <label :for="`pic-${n}`" :id="`label-pic-${n}`" class="w-[200px] h-[200px] flex flex-col align-center justify-center label inline-block bg-sky-200 rounded px-8 py-2 cursor-pointer flex flex-col align-center" style="border:#0ea5e9 dashed 2px">
            <Upload width="48px" height="48px"/>
            Choose a photo
            <input :id="`pic-${n}`" type="file" @change="generateNewInput"/>
          </label>
          </div>
        </div>
        <div v-if="selectedCategory === 1" class="w-[80%] flex flex-col align-center justify-center gap-8">
            <h3 class="font-semibold text-xl font-regular">Instrument data</h3>
            <p class="text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vulputate ut odio vel scelerisque.
              Quisque condimentum, urna id dapibus dictum, dui mauris lacinia lacus, eget gravida diam sapien ac ante.
              Phasellus tincidunt ligula ac tristique pretium. Quisque rutrum porta mi, in accumsan sem facilisis a.</p>

          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="name" class="flex flex-col gap-1 w-[50%]">Nome
              <input id="name" type="text" class="rounded bg-white p-2"/>
            </label>
            <label for="year" class="flex flex-col gap-1 w-[50%]">Anno di costruzione
              <input id="year" type="text" class="rounded bg-white p-2" />
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="paletta" class="flex flex-col gap-1 w-[50%]">Paletta
              <input id="paletta" type="text" class="rounded bg-white p-2" />
            </label>
            <label for="manico" class="flex flex-col gap-1 w-[50%]">Manico
              <input id="manico" type="text" class="rounded bg-white p-2" />
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="board" class="flex flex-col gap-1 w-[50%]">Tavola
              <input id="board" type="tel" class="rounded bg-white p-2"/>
            </label>
            <label for="mech" class="flex flex-col gap-1 w-[50%]">Meccaniche
              <input id="mech" type="email" class="rounded bg-white p-2" />
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="binding" class="flex flex-col gap-1 w-[50%]">Binding
              <input id="binding" type="text" class="rounded bg-white p-2"/>
            </label>
            <label for="battip" class="flex flex-col gap-1 w-[50%]">Battipenna
              <input id="battip" type="text" class="rounded bg-white p-2"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="cordiera" class="flex flex-col gap-1 w-[50%]">Cordiera
              <input id="cordiera" type="text" class="rounded bg-white p-2"/>
            </label>
            <label for="chords" class="flex flex-col gap-1 w-[50%]">Corde
              <input id="chords" type="text" class="rounded bg-white p-2"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="diapason" class="flex flex-col gap-1 w-[50%]">Diapason
              <input id="diapason" type="text" class="rounded bg-white p-2"/>
            </label>
            <label for="pickup" class="flex flex-col gap-1 w-[50%]">Pick up
              <input id="pickup" type="text" class="rounded bg-white p-2"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="keys" class="flex flex-col gap-1 w-[50%]">Tastiera
              <input id="keys" type="text" class="rounded bg-white p-2"/>
            </label>
            <label for="varnish" class="flex flex-col gap-1 w-[50%]">Finitura/Vernice
              <input id="varnish" type="text" class="rounded bg-white p-2"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 mb-8 w-full">
            <label for="bio" class="flex flex-col gap-1 w-full">Bio
              <textarea id="bio" type="text" class="rounded bg-white p-2"/>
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
              <input id="name" type="text" class="rounded bg-white p-2"/>
            </label>
            <label for="year" class="flex flex-col gap-1 w-[50%]">Anno di costruzione
              <input id="year" type="text" class="rounded bg-white p-2" />
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="varnish" class="flex flex-col gap-1 w-[50%]">Vernice
              <input id="varnish" type="text" class="rounded bg-white p-2" />
            </label>
            <label for="board" class="flex flex-col gap-1 w-[50%]">Tavola
              <input id="board" type="text" class="rounded bg-white p-2" />
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="bottom" class="flex flex-col gap-1 w-[50%]">Fondo
              <input id="bottom" type="tel" class="rounded bg-white p-2"/>
            </label>
            <label for="head" class="flex flex-col gap-1 w-[50%]">Fasce a testa
              <input id="head" type="email" class="rounded bg-white p-2" />
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="measurements" class="flex flex-col gap-1 w-[50%]">Misure
              <input id="measurements" type="text" class="rounded bg-white p-2"/>
            </label>
            <label for="width-top" class="flex flex-col gap-1 w-[50%]">Larghezza superiore
              <input id="width-top" type="text" class="rounded bg-white p-2"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="width-central" class="flex flex-col gap-1 w-[50%]">Larghezza centrale
              <input id="width-central" type="text" class="rounded bg-white p-2"/>
            </label>
            <label for="width-bottom" class="flex flex-col gap-1 w-[50%]">Larghezza inferiore
              <input id="width-bottom" type="text" class="rounded bg-white p-2"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="brand" class="flex flex-col gap-1 w-[50%]">Etichetta
              <input id="brand" type="text" class="rounded bg-white p-2"/>
            </label>
            <label for="diapason" class="flex flex-col gap-1 w-[50%]">Diapason
              <input id="diapason" type="text" class="rounded bg-white p-2"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="bridge" class="flex flex-col gap-1 w-[50%]">Ponticello
              <input id="bridge" type="text" class="rounded bg-white p-2"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2 mb-8 w-full">
            <label for="bio" class="flex flex-col gap-1 w-full">Bio
              <textarea id="bio" type="text" class="rounded bg-white p-2"/>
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
          <div v-for="n in links" class="flex flex-col gap-2">
            <input placeholder="ex.: https://www.google.com" class="rounded bg-white p-2" type="text" :id="`link-${n}`"/>
            <div :id="`button-link-${n}`" class="flex align-center justify-between p-2 rounded bg-stone-400 text-white" @click="generateNewLink">Add new link <AddIcon/></div>
          </div>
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
          <div v-for="n in audioFiles" :key="`audio-${n}`">
            <div :id="`preview-audio-${n}`" class="break-all d-none w-[200px] h-[200px] flex flex-col align-center justify-center label inline-block bg-sky-200 rounded px-8 py-2 cursor-pointer flex flex-col align-center" style="border:#0ea5e9 dashed 2px"></div>
            <label :for="`audio-${n}`" :id="`label-audio-${n}`" class="w-[200px] h-[200px] flex flex-col align-center justify-center label inline-block bg-sky-200 rounded px-8 py-2 cursor-pointer flex flex-col align-center" style="border:#0ea5e9 dashed 2px">
              <Upload width="48px" height="48px"/>
              Choose a file
              <input :id="`audio-${n}`" type="file" @change="generateNewInputAudio"/>
            </label>
          </div>
        </div>
      </div>
    </template>
    <template v-slot:item.5>
      <div class="flex flex-col align-center justify-center gap-8">
        <h3 class="font-semibold text-xl font-regular">Recap</h3>
        <p class="w-[80%] text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vulputate ut odio vel scelerisque.
          Quisque condimentum, urna id dapibus dictum, dui mauris lacinia lacus, eget gravida diam sapien ac ante.
          Phasellus tincidunt ligula ac tristique pretium. Quisque rutrum porta mi, in accumsan sem facilisis a.</p>
        <div class="flex flex-wrap gap-4">
          <v-card>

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