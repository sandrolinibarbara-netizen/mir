<script setup lang="ts">
  const router = useRoute();
  const id = router.params.id
  const {data: user, pending: userLoading} = useFetch(`/api/collectors/profile/${id}`)
  const {data: instruments, pending: instrumentsLoading} = useFetch(`/api/instruments/user/${id}`)
  console.log(instruments)

</script>

<template>
  <PublicProfile :user=user :user-loading=userLoading role="collector" type="persona" :instruments=instruments />

</template>

<style scoped lang="scss">

</style>