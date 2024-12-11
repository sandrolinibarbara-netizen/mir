<script setup lang="ts">

  const router = useRoute();
  const id = router.params.id;

  const roleStore = useRoleListStore();
  const {role, displayedUser, isLoading} = storeToRefs(roleStore);
  const userStore = useUserStore();
  const {currentUser} = storeToRefs(userStore);
   if(!currentUser.value.role) {
     await navigateTo('/archive-denied')
   } else {
    roleStore.getAllInstrumentsInfos(id);
   }

  const companyName = computed(() => {
    if(role.value === 'collectors') {
      const arr = displayedUser.value.company.split(' ');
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
  const color = computed(() => {
    return role.value === 'constructors'
        ? 'h-orange'
        : role.value === 'collectors'
            ? 'braun'
            : 'slate-950'
  });
</script>

<template>
  <div v-if="isLoading === true" class="text-9xl h-screen text-h-orange flex align-center justify-center pt-32 font-regular">Loading...</div>
  <div v-else :class="`w-[90vw] m-auto pb-16 flex flex-col gap-8 ${displayedUser.instruments.length === 0 ? 'h-screen' : ''}`">
    <div class="w-full pt-32 mb-20">
      <div class="w-full">
        <BackButton content="Back" :back="true"/>
      </div>
      <div class="flex gap-12">
        <img class="w-[350px] h-[475px] rounded object-cover object-top" :src="displayedUser.avatar.url" alt="public-profile-image"/>
        <div class="w-2/3">
          <div v-if="role === 'constructors'">
            <H2 :smaller="true" :title-italic="`${displayedUser.name}`" :title-reg="`${displayedUser.lastname}`" class="pt-2" :color-italic="`${color}`" :color-reg="`${color}`"/>
            <h4 class="pb-6 pt-2 font-italic font-medium text-0.5lg text-h-orange">{{displayedUser.company ?? '-'}}</h4>
          </div>
          <div v-else>
            <H2 :smaller="true" :title-italic="`${companyName[0]}`" :title-reg="`${companyName[1]}`" class="pt-2 pb-6" :color-italic="`${color}`" :color-reg="`${color}`" />
          </div>
          <div>
            <p>{{displayedUser.bio}}</p>
          </div>
          <div class="mt-12 flex gap-12 w-full">
            <div class="max-w-[33%] h-[120px]">
              <img class="rounded h-full" alt='logo' src="https://img.freepik.com/vettori-gratuito/gradiente-di-illustrazione-di-uccelli-colorati_343694-1741.jpg?t=st=1733933660~exp=1733937260~hmac=c4d98ca6768c0b4aa26b43d4cc0b94e57882da42bba348c5f6895e9dc1459cb8&w=1380"/>
            </div>
            <div>
              <h3 :class="`font-italic text-${color} text-0.5lg font-medium mb-2`">Contacts</h3>
              <p v-if="role === 'collectors'" class="font-regular">Representative: {{displayedUser.name + " " + displayedUser.lastname}}</p>
              <p class="font-regular"><span>Where to find:</span> {{displayedUser.city}}, {{displayedUser.country}}</p>
              <p class="font-regular"><span>Phone:</span> {{displayedUser.phone}}</p>
              <p class="font-regular"><span>Email:</span> {{displayedUser.contactMail}}</p>
            </div>
            <div>
              <h3 :class="`font-italic text-${color} text-0.5lg font-medium mb-2`">Social media</h3>
              <div class="flex flex-col">
                <NuxtLink v-for="social in displayedUser.socialMedia" :key="social.link" :to="social.link" class="font-regular">{{social.link}}</NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="displayedUser.instruments && displayedUser.instruments.length > 0">
      <H2 title-italic="Instruments" title-reg="" class="pb-12" :color-italic="`${color}`" :color-reg="`${color}`"/>
      <ul class="flex gap-4 w-full flex-wrap">
        <li class="w-full" v-for="(item, index) in displayedUser.instruments" :key="index">
          <InstrumentItem :instrument=item />
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>