<script
  setup
  lang="ts"
>

import { computed, ref } from 'vue';

interface Props {
  year: number;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  (e: 'select-year', year: number): void
}>();
const page = ref(0);

const years = computed(() => {
  const years = [];
  for (let i = -7; i < 8; i++) {
    years.push((props.year + page.value * 15) + i);
  }
  return years;
});

const changePage = (direction: -1 | 1) => page.value = page.value + direction;
</script>

<template>
  <div
    class="flex"
  >
    <button
      class="px-2 cursor-pointer hover:bg-white/10 transition-colors"
      @click="changePage(-1)"
    >&larr;</button>
    <div class="flex-1 grid grid-cols-3">
      <button
        v-for="year in years"
        :key="year"
        type="button"
        class="capitalize cursor-pointer hover:bg-white/10 transition-colors"
        @click="emit('select-year', year)"
      >
        {{ year }}
      </button>
    </div>
    <button
      class="px-2 cursor-pointer hover:bg-white/10 transition-colors"
      @click="changePage(1)"
    >&rarr;</button>
  </div>
</template>
