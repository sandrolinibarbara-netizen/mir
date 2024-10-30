<script setup lang="ts">
  import FileInput from "@/components/FileInput.vue";

  const plans = [
    {
      value: '1',
      name: 'Visitor',
      price: 199,
      checked: 4,
      color: 'visitor'
    },
    {
      value: '2',
      name: 'Instrument Maker',
      price: 299,
      checked: 8,
      color: 'h-orange'
    },
    {
      value: '3',
      name: 'Collector',
      price: 399,
      checked: 10,
      color: 'braun'
    }
  ]
  const selectedPlan = ref({
    value: 0,
    name: '',
    price: 0,
    color: ''
  });
  const selectedStepper = ref(1)
  const next = () => {
    if (selectedStepper.value < 2) {
      selectedStepper.value += 1;
    }
  }
  function selectPlan(e) {
    const selected = Number(e.currentTarget.value)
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

  function log() {
    console.log('QUASO')
  }
</script>

<template>
  <v-stepper editable v-model="selectedStepper" :items="['Choose you subscription', 'Your data']" bg-color="#F8F2EF" class="w-[70vw] m-auto py-24">
    <template v-slot:item.1>
      <div class="flex flex-col align-center justify-center gap-8">
        <H2 title-italic="Choose your" title-reg="subscription" class="pt-8 pb-12" color-italic="slate-950" color-reg="slate-950" :thin='true'/>
        <div class="flex align-center justify-center w-full gap-4">
          <button :value="`${plans[0].value}`" @click="selectPlan" :class="`rounded text-start ${selectedPlan.value === 1 ? 'active' : ''}`">
            <SubPlan :name="`${plans[0].name}`" :price=plans[0].price :checked=plans[0].checked selectable/>
          </button>
          <button :value="`${plans[1].value}`" @click="selectPlan" :class="`rounded text-start ${selectedPlan.value === 2 ? 'active' : ''}`">
            <SubPlan :name="`${plans[1].name}`" :price=plans[1].price :checked=plans[1].checked selectable/>
          </button>
          <button :value="`${plans[2].value}`" @click="selectPlan" :class="`rounded text-start ${selectedPlan.value === 3 ? 'active' : ''}`">
            <SubPlan :name="`${plans[2].name}`" :price=plans[2].price :checked=plans[2].checked selectable/>
          </button>
        </div>
      </div>
    </template>
    <template v-slot:item.2>
      <form id="personal-data" class="mb-8" @submit.prevent="log">
        <div class="flex flex-col align-center justify-start">
        <div class="w-[50%] text-start font-regular">
          <div class="mb-4">
            <h3 class="font-medium text-lg">Subscription</h3>
          </div>
          <div v-if="selectedPlan.value !== 0" class="rounded w-full bg-white" style="border: #61524C solid 1px">
            <div :class="`${selectedPlan.color} rounded-t-[5px] p-4`">
              <h4 class="text-0.5xl text-menu font-italic">{{selectedPlan.name}}</h4>
            </div>
            <h5 class="text-braun font-regular p-4"><span class="text-0.5xl">€ {{selectedPlan.price}},00 </span><span class="text-md">/ MONTH</span></h5>
          </div>
          <p v-else>No subscription plan has been chosen. In order to proceed, don't forget to select one.</p>
        </div>

        <div class="w-[50%] text-start">
          <div class="mb-4 mt-12">
            <h3 class="font-medium text-lg">Profile picture</h3>
          </div>
          <div class="flex gap-4">
            <FileInput id="avatar" label="Choose your profile picture"/>
          </div>
        </div>

        <div class="w-[50%] text-start">
          <div class="mb-4 mt-12">
            <h3 class="font-medium text-lg">ID</h3>
          </div>
          <div class="flex gap-4">
            <FileInput id="id-front" label="ID Front"/>
            <FileInput id="id-back" label="ID Back"/>
          </div>
        </div>

        <div class="w-[50%] text-start">
          <div class="mb-4 mt-12">
            <h3 class="font-medium text-lg">Personal information</h3>
          </div>
          <div class="flex justify-between gap-4 mt-2 w-full">
            <label for="name" class="flex flex-col gap-1 w-[50%]">Name
              <input id="name" type="text" class="rounded bg-white p-2"/>
            </label>
            <label for="surname" class="flex flex-col gap-1 w-[50%]">Surname
              <input id="surname" type="text" class="rounded bg-white p-2"/>
            </label>
          </div>
          <div class="flex align-center gap-2 rounded w-full mt-4">
            <div class="bg-braun h-[1px] w-[50%]"></div>
            <p>or</p>
            <div class="bg-braun h-[1px] w-[50%]"></div>
          </div>
          <div class="mt-2">
            <label for="company" class="flex flex-col gap-1">Company
              <input id="company" type="text" class="rounded bg-white p-2"/>
            </label>
          </div>
          <div class="w-full mt-8">
            <label for="birthday" class="flex flex-col gap-1">Birthday
              <input id="birthday" type="date" class="rounded bg-white p-2"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2">
            <label for="vat" class="flex flex-col gap-1 w-[50%]">VAT
              <input id="vat" type="text" class="rounded bg-white p-2"/>
            </label>
            <label for="fiscal-code" class="flex flex-col gap-1 w-[50%]">Fiscal code
              <input id="fiscal-code" type="text" class="rounded bg-white p-2"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2">
            <label for="phone" class="flex flex-col gap-1 w-[50%]">Phone
              <input id="phone" type="text" class="rounded bg-white p-2"/>
            </label>
            <label for="contact-email" class="flex flex-col gap-1 w-[50%]">Contact email
              <input id="contact-email" type="text" class="rounded bg-white p-2"/>
            </label>
          </div>
          <div class="flex justify-between gap-4 mt-2">
            <label for="city" class="flex flex-col gap-1 w-[50%]">City
              <input id="city" type="text" class="rounded bg-white p-2"/>
            </label>
            <label for="country" class="flex flex-col gap-1 w-[50%]">Country
              <input id="country" type="text" class="rounded bg-white p-2"/>
            </label>
          </div>
        </div>

      </div>
      </form>
    </template>
    <template v-slot:next>
      <button v-if="selectedStepper !== 2" @click="next" type="button" class="rounded px-4 py-2 bg-gray-200 hover:bg-gray-300">Next &rarr;</button>
      <button v-else form="personal-data" type="submit" class="rounded px-4 py-2 bg-gray-200 hover:bg-gray-300">Submit &rarr;</button>
    </template>
  </v-stepper>
</template>

<style scoped lang="scss">

</style>