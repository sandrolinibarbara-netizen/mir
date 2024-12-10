<script setup lang="ts">
  import {navigate} from "@/composables/navigate";

  type Profile = {
    type: 'persona' | 'company'
  }

  const props = defineProps<Profile>();
  const router = useRoute();
  const id = router.params.id;

  const roleStore = useRoleListStore();
  const userStore = useUserStore();
  const {currentUser} = storeToRefs(userStore);
  const {role, displayedUser, isLoading} = storeToRefs(roleStore);

  if(!currentUser.value.role) {
    await navigate('/archive-denied');
  } else {
    roleStore.getAllInstrumentsInfos(id);
  }

  const companyName = computed(() => {
    if(props.type === 'company') {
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
  <div v-else class="w-[90vw] m-auto pb-16 flex flex-col gap-8">
    <div class="w-full pt-32 mb-20">
      <div class="w-full">
        <BackButton content="Back" background="bg-transparent" :back="true"/>
      </div>
      <div class="flex gap-12">
        <img class="w-[350px] h-[500px] rounded object-cover" :src="displayedUser.avatar.url" alt="public-profile-image"/>
        <div class="w-2/3">
          <H2 v-if="props.type === 'persona'" :title-italic="`${displayedUser.name}`" :title-reg="`${displayedUser.lastname}`" class="pt-8 pb-12" :color-italic="`${color}`" :color-reg="`${color}`"/>
          <H2 v-else :title-italic="`${companyName[0]}`" :title-reg="`${companyName[1]}`" class="pt-4 pb-12" :color-italic="`${color}`" :color-reg="`${color}`" />
          <div>
            <p>{{displayedUser.bio}}</p>
          </div>
          <div class="mt-12 flex gap-12">
            <div>
              <h3 :class="`font-italic text-${color} text-0.5lg font-medium mb-2`">Contacts</h3>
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