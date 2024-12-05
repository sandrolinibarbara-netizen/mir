<script setup lang="ts">
  type Profile = {
    type: 'persona' | 'company'
  }

  const props = defineProps<Profile>();
  const router = useRoute();
  const id = router.params.id;
  const roleStore = useRoleListStore();
  roleStore.getAllInstrumentsPics(id);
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
</script>

<template>
  <PublicProfile :user=user :role=role :type="`${type}`" :instruments=instruments :is-loading="isLoading" />
</template>

<style scoped lang="scss">

</style>