<script setup lang="ts">
  type Response = {
    userLoading: 'idle' | 'pending' | 'success' | 'error',
    user: unknown,
    instruments: unknown[],
    role: 'constructors' | 'collectors' | undefined,
    type: 'persona' | 'company'
  }

  const props = defineProps<Response>();
  const color = computed(() => {
    return props.role === 'constructors'
        ? 'h-orange'
        : props.role === 'collectors'
            ? 'braun'
            : 'slate-950'
  });
  const companyName = computed(() => {
    if(props.type === 'company') {
      const arr = props.user[0].company.split(' ');
      if(arr.length === 2) {
        return arr;
      } else if(arr.length === 1) {
        arr.push('');
        return arr;
      } else {
        const newArr = [];
        newArr.push(arr.slice(0, -1).join(' '), arr[arr.length - 1]);
        return newArr;
      }
    }
  })
</script>

<template>
  <div v-if="userLoading === 'pending'">Loading...</div>
  <div v-else class="w-[90vw] m-auto pb-16 flex flex-col gap-8">
    <div class="w-full h-[90vh] pt-32 mb-20 flex gap-12">
      <div class="w-1/3">
        <img class="w-full rounded" src="https://img.freepik.com/foto-gratuito/uomo-afroamericano-che-lavora-dietro-un-computer-portatile-e-scrive-su-un-taccuino-uomo-con-la-barba-seduto-in-un-caffe_1157-48479.jpg?t=st=1729075555~exp=1729079155~hmac=85d5d46120da6bd6448d84beea89a3103b37c2f9fed70f49e4981edacca2c0a0&w=900" alt="public-profile-image"/>
      </div>
      <div class="w-2/3">
        <H2 v-if="props.type === 'persona'" :title-italic="`${user[0].name}`" :title-reg="`${user[0].lastname}`" class="pt-8 pb-12" :color-italic="`${color}`" :color-reg="`${color}`"/>
        <H2 v-else :title-italic="`${companyName[0]}`" :title-reg="`${companyName[1]}`" class="pt-4 pb-12" :color-italic="`${color}`" :color-reg="`${color}`" />
        <div>
          <p>{{user[0].bio}}</p>
        </div>
        <div class="mt-12">
          <h3 :class="`font-italic text-${color} text-0.5lg font-medium mb-2`">Contacts</h3>
          <p class="font-regular"><span>Where to find:</span> {{user[0].city}}, {{user[0].country}}</p>
          <p class="font-regular"><span>Phone:</span> {{user[0].phone}}</p>
          <p class="font-regular"><span>Email:</span> {{user[0].contactMail}}</p>
        </div>
      </div>
    </div>
    <div v-if="instruments.length > 0">
      <H2 title-italic="Instruments" title-reg="" class="pb-12" :color-italic="`${color}`" :color-reg="`${color}`"/>
      <ul class="flex gap-4 w-full">
        <li class="w-2/4" v-for="(item, index) in instruments" :key="index">
          <InstrumentItem :instrument=item />
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>