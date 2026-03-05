<script setup lang="ts">
  type Accordion = {
    question: string,
    itemClasses?: string,
    bodyClasses?: string,
    borderBottom?: boolean,
    icon?: string
  }

  const prop = defineProps<Accordion>()

  const toggled = ref(false)
  const classes = computed(() => toggled.value ? "max-h-[500px] py-6 overflow-y-auto" : "max-h-0 overflow-hidden")

  function toggle() {
    toggled.value = !toggled.value
  }
</script>

<template>
  <div :class="`${itemClasses} font-regular`">
    <div class="flex p-4 py-2 align-center justify-between font-medium" :style="`${borderBottom ? 'border-bottom: #61524C solid 1px' : ''}`">
      <div class="flex gap-2 align-center">
        <Filter v-if="icon === 'filter'" width="16px" height="16px" class="ml-[-0.5rem]"/>
        {{question}}
      </div>
      <button @click="toggle" class="text-lg">+</button>
    </div>
    <div :class="`transition-all duration-1000 px-4 ${bodyClasses} ${classes}`">
      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">
/* width */
::-webkit-scrollbar {
  height: 7px;
  width: 7px;
}

/* Track */
::-webkit-scrollbar-track {
  border-radius: 10px;
}

/* Handle */
::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}

/* Handle on hover */
::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

</style>