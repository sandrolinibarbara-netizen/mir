<script setup lang="ts">
  const router = useRoute();
  const id = router.params.id
  const {data: user, pending: userLoading} = useFetch(`/api/constructors/profile/${id}`)
  const type = computed(() => user[0].name ? 'persona' : 'company')
</script>

<template>
  <PublicProfile :user=user :user-loading=userLoading role="constructor" type="company"/>
</template>

<style scoped lang="scss">

</style>