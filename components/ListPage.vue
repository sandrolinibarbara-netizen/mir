<script setup lang="ts">
  type List = {
    data: any,
    title: string | undefined,
    color: string,
    user: 'collectors' | 'constructors'
  }

  const props = defineProps<List>()

</script>

<template>
  <section>
    <div class="pt-24 w-[90vw] m-auto">
      <H2 :title-italic="`${title}`" title-reg="list" class="pt-8 pb-12" :color-italic="`${color}`" :color-reg="`${color}`"/>
      <SearchBar/>
    </div>
    <div class="filters flex flex-col min-[1000px]:flex-row w-[90vw] m-auto mt-4 pb-24">
      <slot/>
      <ul class="flex flex-col font-regular text-slate-950 min-[1000px]:w-2/3 w-full font-medium text-0.5lg">
        <li v-if="user === 'constructors'" class="w-full flex align-center mb-4 font-italic">
          <span class="w-1/3 inline-block mr-2">Last name</span>
          <span class="w-[25%] inline-block">Name</span>
          <span class="w-1/3 inline-block">Workshop</span>
        </li>
        <li v-else class="w-full flex align-center mb-4 font-italic">
          <span class="w-2/4 inline-block mr-2">Collection</span>
          <span class="w-[40%] inline-block">Representative</span>
        </li>
        <li v-if="user === 'constructors'" v-for="(user, index) in data" :key="user.name" class="w-full py-3" style="border-bottom: #61524C solid 1px">
          <NuxtLink :to="`/${title.toLowerCase()}/${user.objectId}`" class="w-full flex align-center pr-2 pl-1">
            <span :class="`w-1/3 inline-block text-${color} mr-2`">{{user.lastname.toUpperCase()}}</span>
            <span class="w-[25%] inline-block font-italic">{{user.name}}</span>
            <span :class="`w-1/3 inline-block font-italic break-normal`">{{user.company ?? '-'}}</span>
            <span class="ml-2">&rarr;</span>
          </NuxtLink>
        </li>
        <li v-else v-for="(user, index) in data" :key="user.company" class="w-full py-3" style="border-bottom: #61524C solid 1px">
          <NuxtLink :to="`/${title.toLowerCase()}/${user.objectId}`" class="w-full flex align-center pr-2 pl-1">
            <span :class="`w-2/4 inline-block text-${color} mr-2`">{{user.company.toUpperCase()}}</span>
            <span :class="`w-[40%] inline-block font-italic`">{{user.name + " " + user.lastname}}</span>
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
  }
}
</style>