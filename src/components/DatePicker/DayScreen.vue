<script
  lang="ts"
  setup
>
import type { DatePickerScreen } from '@/components/DatePicker/types';
import { computed } from 'vue';

interface Props {
  selected: Date;
  currentMonth: number;
  currentMonthName: string;
  currentYear: number;
  weekDays: string[];
  weekDayOffset: number;
  maxDaysInMonth: number;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  (e: 'change-month', month: number): void;
  (e: 'change-year', year: number): void;
  (e: 'show-screen', name: DatePickerScreen): void;
  (e: 'update:selected', date: Date): void
}>();

const weekDayOffsetMap = [
  '',
  'col-span-1',
  'col-span-2',
  'col-span-3',
  'col-span-4',
  'col-span-5',
  'col-span-6',
];
const dayNumbers = computed(
  () => Array.from({ length: props.maxDaysInMonth }, (_, i) => i + 1),
);
const hasSelectedDay = computed(() =>
  (props.currentMonth === props.selected.getMonth() + 1) && props.currentYear === props.selected.getFullYear(),
);

const changeMonth = (direction: 1 | -1): void => {
  const newMonth = props.currentMonth + direction;
  const month = ((newMonth - 1 + 12) % 12) + 1;
  const year =
    newMonth < 1 ? props.currentYear - 1 :
      newMonth > 12 ? props.currentYear + 1 :
        props.currentYear;

  emit('change-month', month);
  emit('change-year', year);
};

const prevMonth = () => changeMonth(-1);
const nextMonth = () => changeMonth(1);

const showMonthScreen = () => emit('show-screen', 'months');
const showYearScreen = () => emit('show-screen', 'years');
const selectDate = (day: number) => emit(
  'update:selected',
  new Date(`${ props.currentYear }-${ props.currentMonth }-${ day }`),
);
</script>

<template>
  <div class="flex items-center justify-between">
    <button
      aria-label="Previous month"
      class="px-3 hover:bg-current/10 transition-colors cursor-pointer"
      type="button"
      @click="prevMonth"
    >&larr;
    </button>
    <button
      aria-label="Select month"
      class="p-1 capitalize hover:bg-current/10 transition-colors cursor-pointer"
      type="button"
      @click="showMonthScreen"
    >
      {{ currentMonthName }}
    </button>
    <button
      aria-label="Select year"
      class="p-1 cursor-pointer hover:bg-current/10 transition-colors"
      type="button"
      @click="showYearScreen"
    >
      {{ currentYear }}
    </button>
    <button
      aria-label="Next month"
      class="px-3 cursor-pointer hover:bg-current/10 transition-colors"
      type="button"
      @click="nextMonth"
    >&rarr;
    </button>
  </div>
  <div class="grid grid-cols-7 text-center">
    <div
      v-for="day in weekDays"
      :key="day"
    >
      {{ day }}
    </div>
  </div>
  <div
    :aria-label="`Day list of ${ currentMonth }`"
    class="grid grid-cols-7 gap-0.5"
  >
    <div
      :class="weekDayOffsetMap[weekDayOffset]"
    />
    <button
      v-for="date in dayNumbers"
      :key="date"
      :aria-label="`${date} ${currentMonthName} ${currentYear}`"
      :class="{
        'border-blue-500': date === selected.getDate() && hasSelectedDay,
      }"
      class="p-1.5 hover:bg-current/10 transition-colors cursor-pointer"
      type="button"
      @click="selectDate(date)"
    >
      {{ date }}
    </button>
  </div>
</template>
