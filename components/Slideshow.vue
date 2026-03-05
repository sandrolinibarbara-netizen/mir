<script setup lang="ts">
type ImageInfo = {
  data: any,
  type: 'user' | 'instrument'
}

const props = defineProps<ImageInfo>()

const carouselIndex = ref(0);
const carouselImage = ref({src:'/', alt:''});
const showFullPicModal = ref(false);
const showArrows = ref(false);
const zoom = ref(false);
const min = ref(0);
const max = ref(0);
const zoomValue = ref(0)

const defaultPic = new URL(`@/assets/images/DSC3566_a4798d69-8980-44b4-afe4-cce077825676.webp`, import.meta.url).href

onMounted(() => {
  const img = document.getElementById('img-preview');
  img.addEventListener('load', () => {
    console.log('load', img.getBoundingClientRect().width)
  });
  window.addEventListener('keydown', (e) => {
    if(showFullPicModal.value === true && e.code === 'Escape') {
      closeModal();
    }
  })
})
function toggleModal(i:number) {
  carouselIndex.value = i;
  if(props.type === 'user') {
    if (i === 0) {
      showArrows.value = true;
      carouselImage.value.alt = 'user-idFront';
      carouselImage.value.src = props.data.user.idFront?.url ? props.data.user.idFront.url : defaultPic;
    } else if (i === 1) {
      showArrows.value = true;

      carouselImage.value.alt = 'user-idBack';
      carouselImage.value.src = props.data.user.idBack?.url ? props.data.user.idBack.url : defaultPic;
    } else if (i === 2) {
      showArrows.value = false;
      carouselImage.value.alt = 'user-avatar';
      carouselImage.value.src = props.data.user.avatar?.url ? props.data.user.avatar.url : defaultPic;
    } else {
      showArrows.value = false;
      carouselImage.value.alt = 'user-logo';
      carouselImage.value.src = props.data.user.logo.url;
    }

  } else if(props.type === 'instrument') {
    showArrows.value = true;
    carouselImage.value.alt = props.data[carouselIndex.value].name;
    carouselImage.value.src = props.data[carouselIndex.value].file.url;
  }
  showFullPicModal.value = true;
}

function changeIndex(step:'previous'|'next'|undefined) {
  if(props.type === 'user') {
    if (carouselIndex.value === 0) {
      carouselIndex.value = 1;
      carouselImage.value.alt = 'user-idBack';
      carouselImage.value.src = props.data.user.idBack?.url ? props.data.user.idBack.url : defaultPic;
    } else if (carouselIndex.value === 1) {
      carouselIndex.value = 0;
      carouselImage.value.alt = 'user-idFront';
      carouselImage.value.src = props.data.user.idFront?.url ? props.data.user.idFront.url : defaultPic;
    }
  } else if(props.type === 'instrument') {
    if(step === 'previous') {
      carouselIndex.value--;
      if(carouselIndex.value < 0) {
        carouselIndex.value = props.data.length - 1
      }
    } else {
      carouselIndex.value++;
      if(carouselIndex.value > props.data.length - 1) {
        carouselIndex.value = 0
      }
    }
    carouselImage.value.alt = props.data[carouselIndex.value].name;
    carouselImage.value.src = props.data[carouselIndex.value].file.url;
  }
}

function closeModal() {
  showFullPicModal.value = false;
  zoom.value = false;
}

function toggleZoom() {
  zoom.value = !zoom.value
  const img = document.getElementById('img-preview');
  if(zoom.value) {
    setTimeout(() => {
      min.value = img.getBoundingClientRect().width;
      zoomValue.value = img.getBoundingClientRect().width;
      max.value = img.naturalWidth;
    }, 100)
  } else {
    img.style.width = '100%'
  }

}

function updateZoom() {
  const img = document.getElementById('img-preview');
  img.style.width = ((100 * zoomValue.value) / min.value).toString() + '%';
}

defineExpose({
  toggleModal
})
</script>

<template>
  <div id="modal-request" :class="`${showFullPicModal ? '' : 'hidden'} w-full h-full flex align-center justify-center fixed top-0 left-0 bg-slate-800/50`" style="z-index: 70">
    <div class="rounded bg-white shadow-lg max-w-[80vw] max-h-[80vh] overflow-auto relative stylish-bars" id="div-img" style="border: solid 12px #FFFFFF; border-radius: 8px">
      <div class="fixed top-10 right-[8.5vw] rounded-full bg-slate-50 p-1 cursor-pointer" @click="closeModal">
        <Close class="w-6 h-6"/>
      </div>
      <div v-if="showArrows" class="fixed w-[90vw] flex justify-between align-center" style="transform: translate(-50%, -50%); top: 50%; left: 50%">
        <div class="rounded-full bg-slate-50 p-1 cursor-pointer" @click="changeIndex('previous')">
          <Left class="w-6 h-6"/>
        </div>
        <div class="rounded-full bg-slate-50 p-1 cursor-pointer" @click="changeIndex('next')">
          <Right class="w-6 h-6"/>
        </div>
      </div>
      <div>
        <div class="fixed mt-2 ml-2 rounded-full bg-slate-50 p-2 cursor-pointer" @click="toggleZoom">
          <ZoomIn v-if="!zoom" class="w-6 h-6" />
          <ZoomOut v-else class="w-6 h-6" />
        </div>
        <div v-if="zoom" class="w-[200px] fixed mt-4 ml-2 rounded-full bg-slate-50 p-3 cursor-pointer flex" style="transform: rotate(90deg); transform-origin: bottom left">
          <MinusZoom class="mr-2" style="transform: rotate(90deg)"/>
          <input type="range" :min="min" :max="max" v-model="zoomValue" @input="updateZoom"/>
          <Plus class="ml-2" style="transform: rotate(90deg)"/>
        </div>
        <img id="img-preview" :src="carouselImage.src" :alt="carouselImage.alt" :class="`rounded ${zoom ? 'less-fit' : 'super-fit'}`"/>
      </div>
    </div>
  </div>

</template>

<style scoped lang="scss">

.less-fit {
  width: 100%;
  max-width: fit-content;
}

.super-fit {
  width: auto;
  height: auto;
  max-width: calc(80vw - 24px);
  max-height: calc(80vh - 24px);
  object-fit: contain;
}

/* Width */
.stylish-bars::-webkit-scrollbar {
  height: 7px;
  width: 7px;
}

/* Track */
.stylish-bars::-webkit-scrollbar-track {
  border-radius: 10px;
}

/* Handle */
.stylish-bars::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}

/* Handle on hover */
.stylish-bars::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>