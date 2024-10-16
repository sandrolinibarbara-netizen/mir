<script setup lang="ts">
  const router = useRoute();
  const id = router.params.id
  const {data: user, pending: userLoading} = useFetch(`/api/constructors/profile/${id}`)
  const {data: instruments, pending: instrumentsLoading} = useFetch(`/api/instruments/user/${id}`)
</script>

<template>
 <PublicProfile :user=user :user-loading=userLoading role="constructor" type="persona" :instruments=instruments />
</template>

<style scoped lang="scss">

</style>