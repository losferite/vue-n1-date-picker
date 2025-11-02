<script
  lang="ts"
  setup
>
import { ref } from 'vue';
import DatePicker from '@/components/DatePicker/DatePicker.vue';

const date = ref('2025-12-05');
const locale = ref('ru-Ru')
</script>

<template>
  <main class="block max-w-lg mx-auto">
    <input
      v-model="date"
      class="p-3 border border-gray-300 rounded"
      type="text"
    />
    <DatePicker
      v-model:date="date"
      :locale="locale"
    />

    <button
      class="block p-3 shadow my-2"
      @click="locale = 'en-US'"
    >Change locale to EN</button>
    <button
      class="block p-3 shadow my-2"
      @click="locale = 'ru-Ru'"
    >Change locale to RU</button>
    <button
      class="block p-3 shadow my-2"
      @click="locale = 'fr'"
    >Change locale to FR</button>
  </main>
</template>
