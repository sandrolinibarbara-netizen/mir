<script setup lang="ts">
  type List = {
    data: any,
    title: string | undefined,
    color: string,
    user: 'collectors' | 'constructors',
  }

  const props = defineProps<List>();

</script>

<template>
  <section>
    <div class="pt-24 w-[90vw] flex flex-col align-center justify-center m-auto">
      <H2 :title-italic="`${title}`" title-reg="list" class="w-full pt-8 pb-12" :color-italic="`${color}`" :color-reg="`${color}`"/>
     <slot name="searchBar"/>
    </div>
    <div class="filters flex flex-col align-center min-[1000px]:flex-row w-[90vw] m-auto mt-4 pb-24">
      <slot/>
      <ul class="flex flex-col font-regular text-slate-950 min-[1000px]:w-2/3 w-[95%] font-medium text-0.5lg">
        <li v-if="user === 'constructors'" class="w-full flex align-center mb-4 font-italic">
          <span class="min-[550px]:w-1/3 w-[45%] inline-block mr-2 normal-text text-[1.25rem]">Last name</span>
          <span class="min-[550px]:w-[25%] w-[45%] inline-block normal-text text-[1.25rem]">Name</span>
          <span class="w-1/3 hidden min-[550px]:inline-block">Workshop</span>
        </li>
        <li v-else class="w-full flex align-center mb-4 font-italic">
          <span class="w-2/4 inline-block mr-2 normal-text text-[1.25rem]">Collection</span>
          <span class="w-[40%] inline-block normal-text text-[1.25rem]">Representative</span>
        </li>
        <li v-if="user === 'constructors'" v-for="(user, index) in data" :key="user.name + ' ' + user.lastname " class="w-full py-3" style="border-bottom: #61524C solid 1px">
          <NuxtLink :to="`/${title.toLowerCase()}/${user.objectId}`" class="w-full flex align-center pr-2 pl-1">
            <span :class="`min-[550px]:w-1/3 w-[45%] inline-block text-${color} mr-2 pb-1 lastname normal-text text-[1.15rem]`">{{user.lastname.toUpperCase()}}</span>
            <span class="min-[550px]:w-[25%] w-[45%] inline-block font-italic normal-text text-[1.15rem]">{{user.name}}</span>
            <span :class="`w-1/3 hidden min-[550px]:inline-block font-italic break-normal`">{{user.company ?? '-'}}</span>
            <span class="ml-2">&rarr;</span>
          </NuxtLink>
          <span :class="`w-full inline-block min-[550px]:hidden font-italic break-normal text-[0.875rem] ml-1 pt-1`" style="border-top: #61524C dashed 1px">Workshop: {{user.company ?? '-'}}</span>
        </li>
        <li v-else v-for="(user, index) in data" :key="user.company + ' ' + index" class="w-full py-3" style="border-bottom: #61524C solid 1px">
          <NuxtLink :to="`/${title.toLowerCase()}/${user.objectId}`" class="w-full flex align-center pr-2 pl-1">
            <span :class="`w-2/4 inline-block text-${color} mr-2 normal-text text-[1.15rem]`">{{user.company.toUpperCase()}}</span>
            <span class="w-[40%] inline-block font-italic normal-text text-[1.15rem]">{{user.name + " " + user.lastname}}</span>
            <span class="ml-2">&rarr;</span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="scss">
@media all and (min-width: 1000px){
  .filters {
    margin-top: 4rem !important;
    align-items: flex-start !important;
  }
}

@media all and (min-width: 550px){
  .lastname {
    padding-bottom: 0 !important;
  }
}

@media all and (min-width: 420px){
  .normal-text {
    font-size: 22px;
    line-height: 1.875rem;
  }
}

</style>