<script setup lang="ts">
  const router = useRoute();
  const id = router.params.id
  const {data: user, status: userLoading} = useFetch(`/api/constructors/profile/${id}`)
  const {data: instruments, status: instrumentsLoading} = useFetch(`/api/instruments/user/${id}`)
  const type = computed(() => user[0].name ? 'persona' : 'company')
</script>

<template>
  <div v-if="userLoading === 'pending' || instrumentsLoading === 'pending'" class="text-9xl h-screen text-h-orange flex align-center justify-center pt-32 font-regular">Loading...</div>
  <PublicProfile v-else :user=user :user-loading=userLoading role="constructor" type="company" :instruments=instruments />
</template>

<style scoped lang="scss">

</style>