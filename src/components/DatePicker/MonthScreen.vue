<script
  setup
  lang="ts"
>
import type { DatePickerScreen } from '@/components/DatePicker/types';

interface Props {
  monthNames: string[];
}

defineProps<Props>();
const emit = defineEmits<{
  (e: 'select-month', month: number): void
}>();
</script>

<template>
  <div class="grid grid-cols-3">
    <button
      v-for="(month, index) in monthNames"
      :key="month"
      type="button"
      class="capitalize cursor-pointer"
      @click="emit('select-month', index + 1)"
    >
      {{ month }}
    </button>
  </div>
</template>
