<script setup lang="ts">
  type List = {
    data: any,
    title: string | undefined,
    color: string,
    typeUser: 'persona' | 'company',
    user: 'collectors' | 'constructors'
  }
  const props = defineProps<List>()

  const mainName = computed(() => props.typeUser === 'persona' ? 'Surname' : 'Company name')

</script>

<template>
  <section>
    <div class="pt-24 w-[90vw] m-auto">
      <H2 :title-italic="`${title}`" title-reg="list" class="pt-8 pb-12" :color-italic="`${color}`" :color-reg="`${color}`"/>
      <SearchBar :type="`${props.typeUser}`"/>
    </div>
    <div class="flex w-[90vw] m-auto pt-12 pb-24">
      <slot/>
      <ul class="flex flex-col font-regular text-slate-950 w-2/3 font-medium text-0.5lg">
        <li class="w-full font-italic mb-4"><span class="w-1/3 inline-block">{{mainName}}</span><span v-if="typeUser === 'persona'">Name</span></li>
        <li  v-for="(user, index) in data" :key="index" style="border-bottom: #61524C solid 1px">
          <NuxtLink :to="`/${title.toLowerCase()}/${typeUser}/${user.objectId}`" class="w-full flex justify-between align-center pr-2 pl-1">
            <div v-if="typeUser === 'persona'" class="w-2/3 py-3">
              <span :class="`w-2/4 inline-block text-${color}`">{{user.lastname.toUpperCase()}}</span>
              <span class="w-2/4 inline-block font-italic">{{user.name}}</span>
            </div>
            <div v-else class="w-4/5 py-3">
              <span :class="`w-2/4 inline-block text-${color}`">{{user.company.toUpperCase()}}</span>
            </div>
           &rarr;
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>