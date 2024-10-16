<script setup lang="ts">
  type Response = {
    userLoading: boolean,
    user: unknown,
    role: 'constructor' | 'collector',
    type: 'persona' | 'company'
  }

  const props = defineProps<Response>();
  const color = computed(() => props.role === 'collector' ? 'braun' : 'h-orange');
  const companyName = computed(() => {
    if(props.type === 'company') {
      const arr = props.user[0].company.split(' ');
      if(arr.length === 2) {
        return arr;
      } else if(arr.length === 1) {
        arr.push('');
        return arr;
      } else {
        const newArr = [];
        newArr.push(arr.slice(0, -1).join(' '), arr[arr.length - 1]);
        return newArr;
      }
    }
  })
</script>

<template>
  <div v-if="userLoading">Loading...</div>
  <div v-else class="w-[90vw] m-auto pt-24">
    <H2 v-if="props.type === 'persona'" :title-italic="`${user[0].name}`" :title-reg="`${user[0].lastname}`" class="pt-8 pb-12" :color-italic="`${color}`" :color-reg="`${color}`"/>
    <H2 v-else :title-italic="`${companyName[0]}`" :title-reg="`${companyName[1]}`" class="pt-8 pb-12" :color-italic="`${color}`" :color-reg="`${color}`" />
  </div>
</template>

<style scoped lang="scss">

</style>