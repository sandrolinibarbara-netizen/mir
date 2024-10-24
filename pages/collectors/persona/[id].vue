<script setup lang="ts">
  const router = useRoute();
  const id = router.params.id
  const {data: user, status: userLoading} = useFetch(`/api/collectors/profile/${id}`)
  const {data: instruments, status: instrumentsLoading} = useFetch(`/api/instruments/user/${id}`)
  console.log(instruments)

</script>

<template>
  <div v-if="userLoading === 'pending' || instrumentsLoading === 'pending'" class="text-9xl h-screen text-braun flex align-center justify-center pt-32 font-regular">Loading...</div>
  <PublicProfile v-else :user=user :user-loading=userLoading role="collector" type="persona" :instruments=instruments />

</template>

<style scoped lang="scss">

</style>