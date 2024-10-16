<script setup lang="ts">
  const router = useRoute();
  const id = router.params.id
  const {data: user, pending: userLoading} = useFetch(`/api/collectors/profile/${id}`)
  console.log(user)
</script>

<template>
  <PublicProfile :user=user :user-loading=userLoading role="collector" type="persona"/>

</template>

<style scoped lang="scss">

</style>