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
    <div class="flex w-[90vw] m-auto pt-12 pb-24">
      <slot/>
      <ul class="flex flex-col font-regular text-slate-950 w-2/3 font-medium text-0.5lg">
        <li v-if="user === 'constructors'" class="w-full flex align-center mb-4 font-italic">
          <span class="w-1/3 inline-block">Last name</span>
          <span class="w-[25%] inline-block">Name</span>
          <span class="w-1/3 inline-block">Workshop</span>
        </li>
        <li v-else class="w-full flex align-center mb-4 font-italic">
          <span class="w-2/4 inline-block">Collection</span>
          <span class="w-[40%] inline-block">Representative</span>
        </li>
        <li v-if="user === 'constructors'" v-for="(user, index) in data" :key="user.name" class="w-full py-3" style="border-bottom: #61524C solid 1px">
          <NuxtLink :to="`/${title.toLowerCase()}/${user.objectId}`" class="w-full flex align-center pr-2 pl-1">
            <span :class="`w-1/3 inline-block text-${color}`">{{user.lastname.toUpperCase()}}</span>
            <span class="w-[25%] inline-block font-italic">{{user.name}}</span>
            <span :class="`w-1/3 inline-block font-italic`">{{user.company ?? '-'}}</span>
           &rarr;
          </NuxtLink>
        </li>
        <li v-else v-for="(user, index) in data" :key="user.company" class="w-full py-3" style="border-bottom: #61524C solid 1px">
          <NuxtLink :to="`/${title.toLowerCase()}/${user.objectId}`" class="w-full flex align-center pr-2 pl-1">
            <span :class="`w-2/4 inline-block text-${color}`">{{user.company.toUpperCase()}}</span>
            <span :class="`w-[40%] inline-block font-italic`">{{user.name + " " + user.lastname}}</span>
            &rarr;
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>