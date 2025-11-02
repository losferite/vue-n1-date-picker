<script
  lang="ts"
  setup
>
import DayScreen from '@/components/DatePicker/DayScreen.vue';
import MonthScreen from '@/components/DatePicker/MonthScreen.vue';
import type { DatePickerScreen } from '@/components/DatePicker/types';
import { getDaysInMonth, getMonthNames, getWeekDayNames } from '@/components/DatePicker/utils.ts';
import YearScreen from '@/components/DatePicker/YearScreen.vue';
import { computed, ref, toRef, watch, watchEffect } from 'vue';

type Props = {
  locale: string;
  date: string;
};
const props = withDefaults(defineProps<Props>(), {
  locale: 'default',
});

const screen = ref<DatePickerScreen>('dates');
const emit = defineEmits([ 'update:date' ]);

const date = toRef(props, 'date');
const activeMonth = ref();
const activeYear = ref();
const selectedDate = ref(date.value ? new Date(date.value) : new Date());

const weekDayNames = computed(() => getWeekDayNames({ locale: props.locale }));
const monthNames = computed(() => getMonthNames({ locale: props.locale }));
const currentMonthName = computed(() => monthNames.value[activeMonth.value - 1] || '');

const maxDaysInMonth = computed(() => getDaysInMonth(activeMonth.value, activeYear.value));

const changeScreen = (screenName: DatePickerScreen) => screen.value = screenName;
const selectDateEvent = (date: Date) => emit('update:date', `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`);

watch(() => props.date, () => {
  selectedDate.value = date.value ? new Date(date.value) : new Date();
  activeMonth.value = selectedDate.value.getMonth() + 1;
  activeYear.value = selectedDate.value.getFullYear();
});
watchEffect(() => selectDateEvent(selectedDate.value));
</script>

<template>
  <div
    class="relative flex flex-col gap-y-2 border text-gray-800 bg-white dark:text-gray-100 dark:bg-gray-800 p-4 w-72 rounded-2xl"
  >
    <DayScreen
      v-model:selected="selectedDate"
      :current-month="activeMonth"
      :currentMonthName="currentMonthName"
      :currentYear="activeYear"
      :maxDaysInMonth="maxDaysInMonth"
      :weekDayOffset="2"
      :weekDays="weekDayNames"
      @change-month="activeMonth = $event"
      @change-year="activeYear = $event"
      @show-screen="changeScreen($event)"
    />
    <Transition
      name="fade"
    >
      <MonthScreen
        v-if="screen === 'months'"
        class="absolute inset-2 bg-white dark:bg-gray-800"
        :monthNames="monthNames"
        @select-month="activeMonth = $event; changeScreen('dates')"
      />
    </Transition>

    <Transition
      name="fade"
    >
      <YearScreen
        v-if="screen === 'years'"
        class="absolute inset-2 bg-white dark:bg-gray-800"
        :year="activeYear"
        @select-year="activeYear = $event; changeScreen('dates')"
      />
    </Transition>
  </div>
</template>
