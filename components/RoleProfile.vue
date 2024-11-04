<script setup lang="ts">
  type Profile = {
    type: 'persona' | 'company'
  }

  const props = defineProps<Profile>();
  const router = useRoute();
  const id = router.params.id;
  const roleStore = useRoleListStore();
  const {role, users} = storeToRefs(roleStore);
  const instruments = computed(() => {
    for(let i = 0; i < users.value.length; i++) {
      if(users.value[i].objectId === id) {
        return users.value[i].instruments;
      }
    }
    return [];
  })
  const {data: user, status: userLoading} = useLazyFetch(`/api/${role.value}/profile/${id}`);
  console.log(user)
</script>

<template>
  <div v-if="userLoading === 'pending'" class="text-9xl h-screen text-braun flex align-center justify-center pt-32 font-regular">Loading...</div>
  <PublicProfile v-else :user=user :user-loading=userLoading :role="`${role}`" :type="`${type}`" :instruments=instruments />
</template>

<style scoped lang="scss">

</style>