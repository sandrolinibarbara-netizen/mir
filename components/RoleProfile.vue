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
  <div v-if="isLoading === true" class="text-9xl h-screen text-h-orange flex align-center justify-center pt-16 font-regular">Loading...</div>
  <div v-else :class="`w-[90vw] min-[1720px]:w-[80vw] m-auto pb-16 flex flex-col gap-8 ${displayedUser.instruments.length === 0 ? 'min-h-screen' : ''}`">
    <div class="w-full pt-20 mb-20 profile">
      <div class="w-full">
        <BackButton content="Back" :back="true"/>
      </div>
      <div class="flex gap-8 flex-col">
        <div class="min-[860px]:flex gap-12 hidden">
          <img class="w-[300px] h-[475px] rounded object-cover object-top" :src="displayedUser.avatar.url" alt="public-profile-image"/>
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
            <div class="mt-12 gap-12 w-full hidden min-[1064px]:flex">
              <div v-if="displayedUser.logo" class="max-w-[33%] min-w-[120px] h-[120px]">
                <img class="rounded h-full w-[120px]" alt='logo' :src="displayedUser.logo.url"/>
              </div>
              <div>
                <h3 :class="`font-italic text-${color} text-0.5lg font-medium mb-2`">Contacts</h3>
                <p v-if="role === 'collectors'" class="font-regular">Representative: {{displayedUser.name + " " + displayedUser.lastname}}</p>
                <p class="font-regular"><span>Where to find:</span> {{displayedUser.city}}, {{displayedUser.country}}</p>
                <p v-if="displayedUser.phone" class="font-regular"><span>Phone:</span> {{displayedUser.phone}}</p>
                <p v-if="displayedUser.contactMail" class="font-regular"><span>Email:</span> {{displayedUser.contactMail}}</p>
              </div>
              <div v-if="displayedUser.socialMedia.length > 0">
                <h3 :class="`font-italic text-${color} text-0.5lg font-medium mb-2`">Social media</h3>
                <div class="flex flex-col">
                  <NuxtLink v-for="social in displayedUser.socialMedia" :key="social.link" :to="social.link" class="font-regular" target="_blank">{{social.link}}</NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="flex flex-col gap-12 min-[860px]:hidden">
            <div v-if="role === 'constructors'">
              <H2 :smaller="true" :title-italic="`${displayedUser.name}`" :title-reg="`${displayedUser.lastname}`" class="pt-2" :color-italic="`${color}`" :color-reg="`${color}`"/>
              <h4 class="pb-6 pt-2 font-italic font-medium text-0.5lg text-h-orange">{{displayedUser.company ?? '-'}}</h4>
              <img class="w-full h-[475px] rounded object-cover object-top" :src="displayedUser.avatar.url" alt="public-profile-image"/>
            </div>
            <div v-else>
              <H2 :smaller="true" :title-italic="`${companyName[0]}`" :title-reg="`${companyName[1]}`" class="pt-2 pb-6" :color-italic="`${color}`" :color-reg="`${color}`" />
              <img class="w-full h-[475px] rounded object-cover object-top" :src="displayedUser.avatar.url" alt="public-profile-image"/>
            </div>
          <div class="w-full">
            <div>
              <p>{{displayedUser.bio}}</p>
            </div>
            <div class="mt-12 gap-12 w-full hidden min-[1064px]:flex">
              <div v-if="displayedUser.logo" class="max-w-[33%] min-w-[120px] h-[120px]">
                <img class="rounded h-full w-[120px]" alt='logo' :src="displayedUser.logo.url"/>
              </div>
              <div>
                <h3 :class="`font-italic text-${color} text-0.5lg font-medium mb-2`">Contacts</h3>
                <p v-if="role === 'collectors'" class="font-regular">Representative: {{displayedUser.name + " " + displayedUser.lastname}}</p>
                <p class="font-regular"><span>Where to find:</span> {{displayedUser.city}}, {{displayedUser.country}}</p>
                <p v-if="displayedUser.phone" class="font-regular"><span>Phone:</span> {{displayedUser.phone}}</p>
                <p v-if="displayedUser.contactMail" class="font-regular"><span>Email:</span> {{displayedUser.contactMail}}</p>
              </div>
              <div v-if="displayedUser.socialMedia.length > 0">
                <h3 :class="`font-italic text-${color} text-0.5lg font-medium mb-2`">Social media</h3>
                <div class="flex flex-col">
                  <NuxtLink v-for="social in displayedUser.socialMedia" :key="social.link" :to="social.link" class="font-regular" target="_blank">{{social.link}}</NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="flex flex-col min-[860px]:flex-row gap-12 w-full min-[1064px]:hidden align-center">
          <div v-if="displayedUser.logo" class="w-full min-[860px]:w-[300px]">
            <img class="min-w-[300px] w-full min-[860px]:w-[300px] h-[200px] rounded object-cover object-top" alt='logo' :src="displayedUser.logo.url"/>
          </div>
          <div class="contacts min-[860px]:w-2/3 w-full flex gap-8 flex-col">
            <div>
              <h3 :class="`font-italic text-${color} text-0.5lg font-medium mb-2`">Contacts</h3>
              <p v-if="role === 'collectors'" class="font-regular">Representative: {{displayedUser.name + " " + displayedUser.lastname}}</p>
              <p class="font-regular"><span>Where to find:</span> {{displayedUser.city}}, {{displayedUser.country}}</p>
              <p v-if="displayedUser.phone" class="font-regular"><span>Phone:</span> {{displayedUser.phone}}</p>
              <p v-if="displayedUser.contactMail" class="font-regular"><span>Email:</span> {{displayedUser.contactMail}}</p>
            </div>
            <div v-if="displayedUser.socialMedia.length > 0">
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
  @media all and (min-width:500px) {
    .contacts {
      flex-direction: row;
    }
  }

  @media all and (min-width:860px) {
    .contacts {
      flex-direction: column;
    }
  }

  @media all and (min-width:580px) {
    .profile {
      padding-top: 8rem;
    }
  }

</style>