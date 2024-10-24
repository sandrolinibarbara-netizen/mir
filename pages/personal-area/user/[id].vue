<script setup lang="ts">
definePageMeta({
  layout: 'backoffice'
})
  const router = useRoute();
  const id = router.params.id
  const {data: user, status: userLoading} = useFetch(`/api/constructors/profile/${id}`)
  const {data: instruments, status: instrumentsLoading} = useFetch(`/api/instruments/user/${id}`)
</script>

<template>
  <div v-if="userLoading === 'pending' || instrumentsLoading === 'pending'" class="text-9xl h-screen text-h-orange flex align-center justify-center pt-32 font-regular">Loading...</div>
  <PublicProfile v-else :user=user :user-loading=userLoading role="constructor" type="persona" :instruments=instruments />
</template>

<style scoped lang="scss">

</style>