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

  if(!currentUser.value.id || !currentUser.value.role) {
    runMiddleware();
  } else if(currentUser.value.id && currentUser.value.role) {
    roleStore.getAllInstrumentsPics(id);
  }

  const {role, users, isLoading} = storeToRefs(roleStore);
  const instruments = computed(() => {
    for(let i = 0; i < users.value.length; i++) {
      if(users.value[i].objectId === id) {
        return users.value[i].instruments;
      }
    }
    return [];
  })
  const user = users.value.filter(el => el.objectId === id)[0]

  async function runMiddleware() {
    if(!currentUser.value.role) {
      await navigate('/archive-denied');
    } else if(currentUser.value.role) {
      await roleStore.getAllInstrumentsPics(id);
    }
  }
</script>

<template>
  <PublicProfile :user=user :role=role :type="`${type}`" :instruments=instruments :is-loading="isLoading" />
</template>

<style scoped lang="scss">

</style>