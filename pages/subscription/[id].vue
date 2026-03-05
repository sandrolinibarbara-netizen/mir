<script setup lang="ts">
definePageMeta({
  middleware: 'user'
})
  const userStore = useUserStore();
  const {currentUser, errorMessage} = storeToRefs(userStore)
  const plans = [
    {
      value: '1',
      name: 'Visitor',
      price: 120,
      checked: 2,
      color: 'visitor'
    },
    {
      value: '2',
      name: 'Instrument Maker',
      price: 120,
      checked: 4,
      color: 'h-orange'
    },
    {
      value: '3',
      name: 'Collector',
      price: 120,
      checked: 4,
      color: 'braun'
    }
  ]
  const selectedStepper = ref(1);
  const disableButton = ref(false);

  const selectedPlan = ref({
    value: 0,
    name: '',
    price: 0,
    color: ''
  });

  const userInfo = ref({
    name: '',
    surname: '',
    company: '',
    collectionType: undefined,
    birthday: '',
    vat: '',
    fiscalCode: '',
    phone: '',
    email: '',
    city: '',
    country: '',
    bio: '',
    'social-media': [],
    plan: 0,
    userPics: {
      avatar: '',
      'id-front': '',
      'id-back': '',
      logo: ''
    }
  })
  const next = () => {
    if (selectedStepper.value < 2 && selectedPlan.value.value !== 0) {
      selectedStepper.value += 1;
    }
  }
  function selectPlan(e) {
    userStore.clearError();
    const selected = Number(e.currentTarget.value)
    userInfo.value.plan = selected;
    selectedPlan.value.value = selected;
    selectedPlan.value.name = plans[selected - 1].name;
    selectedPlan.value.price = plans[selected - 1].price;

    switch(selected) {
      case 1:
        selectedPlan.value.color = 'bg-visitor';
        break;
      case 2:
        selectedPlan.value.color = 'bg-h-orange';
        break;
      case 3:
        selectedPlan.value.color = 'bg-braun';
        break;
    }
  }
  async function submit() {
    disableButton.value = true;
    const birthday = userInfo.value.birthday;
    userInfo.value.birthday = new Date(userInfo.value.birthday)
    await userStore.subscribe(userInfo.value);
    userInfo.value.birthday = birthday;
    disableButton.value = false;
  }
  function generateNewInput(e) {
    const labelInput = document.getElementById('label-' + e.target.id);
    while(labelInput.firstChild) {
      labelInput?.removeChild(labelInput.lastChild)
    }
    labelInput.classList.remove('px-8', 'py-2')
    const imagePreview = document.createElement('img');
    imagePreview.classList.add('rounded', 'w-[200px]', 'h-[200px]', 'object-cover');
    imagePreview.setAttribute('id', 'preview-' + e.target.id);
    imagePreview.setAttribute('alt', 'user-' + e.target.id);
    labelInput.append(imagePreview)
    const [file] = e.target.files;
    userInfo.value.userPics[e.target.id] = file;
    imagePreview?.setAttribute('src', URL.createObjectURL(file));
    console.log(userInfo.value)
  }
  function addLink() {
    userInfo.value['social-media'].push('');
  }
  function removeLink(e) {
    const linkPosition = Number(e.currentTarget.value.split('-')[1]);
    userInfo.value['social-media'].splice(linkPosition, 1);
  }

</script>

<template>
  <v-stepper v-model="selectedStepper" :items="['Choose you subscription', 'Your data']" bg-color="#F8F2EF" class="w-[70vw] m-auto py-24">
    <template v-slot:item.1>
      <div class="flex flex-col align-center justify-center gap-8">
        <H2 title-italic="Choose your" title-reg="subscription" class="pt-8 pb-12" color-italic="slate-950" color-reg="slate-950" :thin='true'/>
        <div class="flex flex-column align-center justify-center w-full gap-4">
          <button class="w-full max-w-[700px]" :value="`${plans[0].value}`" @click="selectPlan" :class="`rounded text-start ${selectedPlan.value === 1 ? 'active' : ''}`">
            <SubPlan :name="`${plans[0].name}`" :price=plans[0].price :checked=plans[0].checked selectable :month="true"/>
          </button>
          <button class="w-full max-w-[700px]" :value="`${plans[1].value}`" @click="selectPlan" :class="`rounded text-start ${selectedPlan.value === 2 ? 'active' : ''}`">
            <SubPlan :name="`${plans[1].name}`" :price=plans[1].price :checked=plans[1].checked selectable/>
          </button>
          <button class="w-full max-w-[700px]" :value="`${plans[2].value}`" @click="selectPlan" :class="`rounded text-start ${selectedPlan.value === 3 ? 'active' : ''}`">
            <SubPlan :name="`${plans[2].name}`" :price=plans[2].price :checked=plans[2].checked selectable/>
          </button>
        </div>
      </div>
    </template>
    <template v-slot:item.2>
      <form id="personal-data" class="mb-8" @submit.prevent="submit">
        <div class="flex flex-col align-center justify-start">
        <div class="w-[50%] text-start font-regular">
          <div class="mb-4">
            <h3 class="font-medium text-lg">Subscription</h3>
          </div>
          <div v-if="selectedPlan.value !== 0" class="rounded w-full bg-white" style="border: #61524C solid 1px">
            <div :class="`${selectedPlan.color} rounded-t-[5px] p-4`">
              <h4 class="text-0.5xl text-menu font-italic">{{selectedPlan.name}}</h4>
            </div>
            <h5 v-if="selectedPlan.value === 1" class="text-braun font-regular p-4">
              <span class="text-0.5xl">FIRST YEAR FREE</span><span class="pl-2 text-md line-through">€ {{selectedPlan.price}}.00 / year</span>
            </h5>
            <h5 v-else-if="selectedPlan.value === 2" class="text-braun font-regular p-4">
              <span class="text-0.5xl">€ 60.00 FIRST YEAR</span><span class="pl-2 text-md line-through">€ {{selectedPlan.price}}.00 / year</span>
            </h5>
            <h5 v-else class="text-braun font-regular p-4">
              <span class="text-0.5xl">PRICE UPON REQUEST</span>
            </h5>
          </div>
          <p v-else>No subscription plan has been chosen. In order to proceed, don't forget to select one.</p>
        </div>

        <div class="w-[50%] text-start">
          <div class="mb-4 mt-12 w-[216px] inline-block">
            <h3 class="font-medium text-lg">Profile picture (*)</h3>
          </div>
          <div v-if="selectedPlan.value !== 1" class="mb-4 mt-12 inline-block">
            <h3 class="font-medium text-lg">{{selectedPlan.value === 2 ? 'Workshop' : 'Collection'}} logo</h3>
          </div>
          <div class="flex gap-4">
            <div>
              <label for="avatar" id="label-avatar" class="w-[200px] h-[200px] flex flex-col align-center justify-center text-center label inline-block bg-sky-200 rounded px-8 py-2 cursor-pointer flex flex-col align-center" style="border:#0ea5e9 dashed 2px">
                <Upload width="48px" height="48px"/>
                Choose your profile picture
              </label>
              <input id="avatar" type="file" @change="generateNewInput" accept=".png, .jpg, .jpeg, .webp"/>
            </div>
            <div v-if="selectedPlan.value !== 1">
              <label for="logo" id="label-logo" class="w-[200px] h-[200px] flex flex-col align-center justify-center text-center label inline-block bg-sky-200 rounded px-8 py-2 cursor-pointer flex flex-col align-center" style="border:#0ea5e9 dashed 2px">
                <Upload width="48px" height="48px"/>
                Choose your {{selectedPlan.value === 2 ? 'workshop' : 'collection'}} logo
              </label>
              <input id="logo" type="file" @change="generateNewInput" accept=".png, .jpg, .jpeg, .webp"/>
            </div>
          </div>
        </div>

        <div v-if="selectedPlan.value !== 1" class="w-[50%] text-start">
          <div class="mb-4 mt-12">
            <h3 class="font-medium text-lg">ID (*)</h3>
          </div>
          <div class="flex gap-4">
            <div>
              <img class="d-none rounded w-[200px] h-[200px] object-cover" alt="instrument-pic" id="preview-id-front" src="#"/>
              <label for="id-front" id="label-id-front" class="w-[200px] h-[200px] flex flex-col align-center text-center justify-center label inline-block bg-sky-200 rounded px-8 py-2 cursor-pointer flex flex-col align-center" style="border:#0ea5e9 dashed 2px">
                <Upload width="48px" height="48px"/>
                ID Front
              </label>
              <input id="id-front" type="file" @change="generateNewInput" accept=".png, .jpg, .jpeg, .webp"/>
            </div>
            <div>
              <img class="d-none rounded w-[200px] h-[200px] object-cover" alt="instrument-pic" id="preview-id-back" src="#"/>
              <label for="id-back" id="label-id-back" class="w-[200px] h-[200px] flex flex-col align-center text-center justify-center label inline-block bg-sky-200 rounded px-8 py-2 cursor-pointer flex flex-col align-center" style="border:#0ea5e9 dashed 2px">
                <Upload width="48px" height="48px"/>
                ID Back
              </label>
              <input id="id-back" type="file" @change="generateNewInput" accept=".png, .jpg, .jpeg, .webp"/>
            </div>
          </div>
        </div>

        <p class="w-[50%] text-start text-sm mt-12 px-4 py-3 border bg-red-200 border-red-500 rounded">Images must be less than 1Mb. Accepted formats: .webp, .png, .jpg</p>

        <div class="w-[50%] text-start">
          <div class="mb-4 mt-12">
            <h3 class="font-medium text-lg">Personal information</h3>
          </div>
          <div v-if="selectedPlan.value === 1">
            <div class="flex justify-between gap-4 mt-2 w-full">
              <label for="name" class="flex flex-col gap-1 w-[50%]">Name (*)
                <input @input="userStore.clearError" id="name" type="text" class="rounded bg-white p-2" v-model="userInfo.name"/>
              </label>
              <label for="surname" class="flex flex-col gap-1 w-[50%]">Surname (*)
                <input @input="userStore.clearError" id="surname" type="text" class="rounded bg-white p-2" v-model="userInfo.surname"/>
              </label>
            </div>
          </div>

          <div v-if="selectedPlan.value === 2">
            <div class="flex justify-between gap-4 mt-2 w-full">
              <label for="name" class="flex flex-col gap-1 w-[50%]">Name (*)
                <input @input="userStore.clearError" id="name" type="text" class="rounded bg-white p-2" v-model="userInfo.name"/>
              </label>
              <label for="surname" class="flex flex-col gap-1 w-[50%]">Surname (*)
                <input @input="userStore.clearError" id="surname" type="text" class="rounded bg-white p-2" v-model="userInfo.surname"/>
              </label>
            </div>
            <div class="mt-2">
              <label for="company" class="flex flex-col gap-1">Workshop
                <input @input="userStore.clearError" id="company" type="text" class="rounded bg-white p-2" v-model="userInfo.company"/>
              </label>
            </div>
          </div>

          <div v-if="selectedPlan.value === 3">
            <div class="mt-2">
              <label for="company" class="flex flex-col gap-1">Collection name (*)
                <input @input="userStore.clearError" id="company" type="text" class="rounded bg-white p-2" v-model="userInfo.company"/>
              </label>
            </div>
            <div class="flex justify-between gap-4 mt-2 w-full">
              <label for="name" class="flex flex-col gap-1 w-[50%]">Representative name (*)
                <input @input="userStore.clearError" id="name" type="text" class="rounded bg-white p-2" v-model="userInfo.name"/>
              </label>
              <label for="surname" class="flex flex-col gap-1 w-[50%]">Representative lastname (*)
                <input @input="userStore.clearError" id="surname" type="text" class="rounded bg-white p-2" v-model="userInfo.surname"/>
              </label>
            </div>
            <div class="w-full mt-8">
              <div><p class="mb-1">Is the collection public or private? (*)</p>
                <div class="flex gap-4">
                  <label class="flex align-center gap-2">Public
                    <input v-model="userInfo.collectionType" @input="userStore.clearError" name="collectionType" value="public" id="public" type="radio" class="rounded bg-white p-2"/>
                  </label>
                  <label class="flex align-center gap-2">Private
                    <input v-model="userInfo.collectionType" @input="userStore.clearError" name="collectionType" value="private" id="private" type="radio" class="rounded bg-white p-2"/>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div class="w-full mt-8">
            <label for="birthday" class="flex flex-col gap-1">Birthday (*)
              <input @input="userStore.clearError" id="birthday" type="date" class="rounded bg-white p-2" v-model="userInfo.birthday"/>
            </label>
          </div>
          <div v-if="selectedPlan.value !== 1" class="flex justify-between gap-4 mt-2">
            <label for="vat" class="flex flex-col gap-1 w-[50%]">VAT
              <input @input="userStore.clearError" id="vat" type="text" class="rounded bg-white p-2" v-model="userInfo.vat"/>
            </label>
            <label for="fiscal-code" class="flex flex-col gap-1 w-[50%]">Fiscal code
              <input @input="userStore.clearError" id="fiscal-code" type="text" class="rounded bg-white p-2" v-model="userInfo.fiscalCode"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2">
            <label for="phone" class="flex flex-col gap-1 w-[50%]">Phone (*)
              <input @input="userStore.clearError" id="phone" type="tel" class="rounded bg-white p-2" v-model="userInfo.phone"/>
            </label>
            <label for="contact-email" class="flex flex-col gap-1 w-[50%]">Contact email
              <input @input="userStore.clearError" id="contact-email" type="email" class="rounded bg-white p-2" v-model="userInfo.email"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2">
            <label for="city" class="flex flex-col gap-1 w-[50%]">City (*)
              <input @input="userStore.clearError" id="city" type="text" class="rounded bg-white p-2" v-model="userInfo.city"/>
            </label>
            <label for="country" class="flex flex-col gap-1 w-[50%]">Country (*)
              <input @input="userStore.clearError" id="country" type="text" class="rounded bg-white p-2" v-model="userInfo.country"/>
            </label>
          </div>
          <div v-if="selectedPlan.value !== 1" class="flex flex-col mt-4">
            <label class="mb-1">Social media</label>
            <div>
              <ul class="flex flex-col w-full gap-2">
                <li v-if="userInfo['social-media'].length > 0" v-for="(link, i) in userInfo['social-media']" :key="`social-media-${i}`" class="flex align-center justify-between">
                  <input placeholder="Add a link to a social media" @input="userStore.clearError" :id="`link-${i}`" class="py-1 px-4 bg-white rounded-l w-full" v-model="userInfo['social-media'][i]"/>
                  <button type="button" class="rounded-r bg-white py-2 px-5" :value="`link-${i}`" @click="removeLink">
                    <Trash/>
                  </button>
                </li>
              </ul>

              <div class="flex align-center justify-between py-2 px-4 rounded bg-stone-400 text-white mt-2">
                Add a social media
                <button type="button" class="p-1 rounded cursor-pointer" @click="addLink">
                  <AddIcon/>
                </button>
              </div>
            </div>
            <label for="country" class="flex flex-col gap-1 w-full mt-4">Bio
              <textarea @input="userStore.clearError" id="bio" type="text" class="rounded bg-white p-2" v-model="userInfo.bio"/>
            </label>
          </div>
        </div>

      </div>
      </form>
    </template>
    <template v-slot:next>
      <button v-if="selectedStepper < 2" @click="next" type="button" class="rounded px-4 py-2 bg-gray-200 hover:bg-gray-300">Next &rarr;</button>
      <button v-else-if="selectedStepper >= 2 && !disableButton" form="personal-data" type="submit" class="rounded px-4 py-2 bg-gray-200 hover:bg-gray-300">Submit &rarr;</button>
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