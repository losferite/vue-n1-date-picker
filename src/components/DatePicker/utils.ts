export function getDaysInMonth(month: number, year: number) {
  return month === 2 ? year & 3 || !(year % 25) && year & 15 ? 28 : 29 : 30 + (month + (month >> 3) & 1);
}

const createFormatFn = (locale: string, options: Intl.DateTimeFormatOptions) => (date: number) => new Intl.DateTimeFormat(
  locale,
  options,
).format(date);

export function getWeekDayNames(config: {
  locale?: string,
  options?: Intl.DateTimeFormatOptions,
  startAtMonday?: boolean
} = {}) {
  const defaultCfg = {
    locale: 'default',
    options: { 'weekday': 'short' },
    startAtMonday: true,
  };
  const cfg = Object.assign({}, defaultCfg, config);

  const format = createFormatFn(cfg.locale, cfg.options);

  const date = new Date();
  date.setHours(15, 0, 0, 0);
  date.setDate(date.getDate() - date.getDay() - (cfg.startAtMonday ? 0 : 1));

  return Array.from({ length: 7 }, () => format(date.setDate(date.getDate() + 1)));
}

export function getMonthNames(config: {
  locale?: string,
  options?: Intl.DateTimeFormatOptions,
} = {}): string[] {
  const defaultCfg = {
    locale: 'default',
    options: { 'month': 'long' },
  };

  const cfg = Object.assign({}, defaultCfg, config);
  const format = createFormatFn(cfg.locale, cfg.options);
  const date = new Date();
  return Array.from({ length: 12 }, (_, i) => format(date.setMonth(i)));
}
