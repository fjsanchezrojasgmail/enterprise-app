
/**
 * DATE UTILS
 * Utilidades generales para trabajar con fechas.
 *
 * No depende de Angular ni de librerías externas.
 *
 * Convenciones:
 * - Date: representa un instante de tiempo.
 * - YYYY-MM-DD: representa una fecha de calendario.
 * - Timestamp: milisegundos desde Unix Epoch, salvo que se indique lo contrario.
 * - Los formatos visuales utilizan es-ES por defecto.
 */

export type DateInput = Date | string | number | null | undefined;

export type DateUnit =
  | 'milliseconds'
  | 'seconds'
  | 'minutes'
  | 'hours'
  | 'days'
  | 'weeks';

export interface DateRange {
  start: Date;
  end: Date;
}

export interface DateFormatOptions extends Intl.DateTimeFormatOptions {
  locale?: string;
}

/* =========================================================
   1. VALIDACIÓN Y CONVERSIÓN
========================================================= */

/**
 * Comprueba si un valor es una fecha válida.
 */
export function isValidDate(value: unknown): boolean {
  if (value instanceof Date) {
    return !Number.isNaN(value.getTime());
  }

  if (typeof value === 'number') {
    return Number.isFinite(value) &&
      !Number.isNaN(new Date(value).getTime());
  }

  if (typeof value !== 'string' || !value.trim()) {
    return false;
  }

  return toDate(value) !== null;
}

/**
 * Convierte un valor en Date.
 *
 * Las cadenas YYYY-MM-DD se interpretan como fechas locales
 * para evitar desplazamientos de día por zonas horarias.
 *
 * Las cadenas ISO con hora y zona horaria representan
 * instantes concretos.
 */
export function toDate(value: DateInput): Date | null {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  if (value instanceof Date) {
    return isNaN(value.getTime())
      ? null
      : new Date(value.getTime());
  }

  if (typeof value === 'number') {
    const date = new Date(value);

    return isNaN(date.getTime()) ? null : date;
  }

  if (typeof value !== 'string') {
    return null;
  }

  const input = value.trim();

  if (!input) {
    return null;
  }

  // Fecha ISO sin hora: YYYY-MM-DD
  const dateOnly = parseISODateOnly(input);

  if (dateOnly) {
    return dateOnly;
  }

  // Fecha ISO con hora o fecha en otro formato
  const date = new Date(input);

  return isNaN(date.getTime()) ? null : date;
}

/**
 * Interpreta estrictamente una fecha YYYY-MM-DD
 * como fecha de calendario local.
 */
export function parseISODateOnly(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

/**
 * Interpreta una fecha española DD/MM/YYYY.
 */
export function parseSpanishDate(value: string): Date | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());

  if (!match) {
    return null;
  }

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);

  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

/**
 * Convierte una fecha en formato YYYY-MM-DD.
 * Conserva el día local.
 */
export function toISODate(value: DateInput): string | null {
  const date = toDate(value);

  if (!date) return null;

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

/**
 * Convierte una fecha a ISO completo en UTC.
 * Ejemplo: 2026-12-20T11:30:00.000Z
 */
export function toISOStringUTC(value: DateInput): string | null {
  const date = toDate(value);

  return date ? date.toISOString() : null;
}

/**
 * Convierte una fecha a formato local:
 * YYYY-MM-DDTHH:mm:ss
 *
 * Útil para controles datetime-local.
 */
export function toLocalDateTimeString(
  value: DateInput
): string | null {
  const date = toDate(value);

  if (!date) return null;

  const pad = (n: number) => String(n).padStart(2, '0');

  return [
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
    `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
  ].join('T');
}

/**
 * Convierte una fecha a formato local:
 * YYYY-MM-DDTHH:mm
 */
export function toDateTimeLocalInput(
  value: DateInput
): string | null {
  const date = toDate(value);

  if (!date) return null;

  const pad = (n: number) => String(n).padStart(2, '0');

  return `${toISODate(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/**
 * Convierte un timestamp Unix en Date.
 * Por defecto se interpreta en milisegundos.
 */
export function fromUnixTimestamp(
  timestamp: number,
  unit: 'seconds' | 'milliseconds' = 'milliseconds'
): Date | null {
  if (!Number.isFinite(timestamp)) return null;

  const milliseconds =
    unit === 'seconds' ? timestamp * 1000 : timestamp;

  const date = new Date(milliseconds);

  return isNaN(date.getTime()) ? null : date;
}

/**
 * Obtiene el timestamp Unix en milisegundos.
 */
export function toUnixTimestamp(value: DateInput): number | null {
  const date = toDate(value);

  return date ? date.getTime() : null;
}

/**
 * Obtiene el timestamp Unix en segundos.
 */
export function toUnixSeconds(value: DateInput): number | null {
  const timestamp = toUnixTimestamp(value);

  return timestamp === null
    ? null
    : Math.floor(timestamp / 1000);
}

/* =========================================================
   2. FORMATEO
========================================================= */

/**
 * Formatea una fecha utilizando Intl.DateTimeFormat.
 */
export function formatDate(
  value: DateInput,
  options: DateFormatOptions = {}
): string {
  const date = toDate(value);

  if (!date) return '';

  const { locale = 'es-ES', ...formatOptions } = options;

  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    ...formatOptions
  }).format(date);
}

/**
 * Formato de fecha y hora.
 */
export function formatDateTime(
  value: DateInput,
  options: DateFormatOptions = {}
): string {
  return formatDate(value, {
    ...options,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

/**
 * Formato largo:
 * 20 de diciembre de 2026.
 */
export function formatLongDate(
  value: DateInput,
  locale = 'es-ES'
): string {
  return formatDate(value, {
    locale,
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

/**
 * Devuelve el nombre del día de la semana.
 */
export function getDayName(
  value: DateInput,
  locale = 'es-ES'
): string {
  return formatDate(value, {
    locale,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

/**
 * Devuelve el nombre del mes.
 */
export function getMonthName(
  value: DateInput,
  locale = 'es-ES'
): string {
  return formatDate(value, {
    locale,
    month: 'long'
  });
}

/**
 * Formatea una hora.
 */
export function formatTime(
  value: DateInput,
  locale = 'es-ES',
  includeSeconds = false
): string {
  return formatDate(value, {
    locale,
    hour: '2-digit',
    minute: '2-digit',
    ...(includeSeconds ? { second: '2-digit' } : {})
  });
}

/**
 * Devuelve una fecha relativa:
 * hace 2 días, dentro de 3 horas, etc.
 */
export function formatRelativeDate(
  value: DateInput,
  locale = 'es-ES',
  baseDate: DateInput = new Date()
): string {
  const date = toDate(value);
  const base = toDate(baseDate);

  if (!date || !base) return '';

  const difference = date.getTime() - base.getTime();

  const units: { unit: Intl.RelativeTimeFormatUnit; ms: number }[] = [
    { unit: 'year', ms: 365 * 86400000 },
    { unit: 'month', ms: 30 * 86400000 },
    { unit: 'week', ms: 7 * 86400000 },
    { unit: 'day', ms: 86400000 },
    { unit: 'hour', ms: 3600000 },
    { unit: 'minute', ms: 60000 },
    { unit: 'second', ms: 1000 }
  ];

  const formatter = new Intl.RelativeTimeFormat(locale, {
    numeric: 'auto'
  });

  for (const item of units) {
    if (Math.abs(difference) >= item.ms) {
      return formatter.format(
        Math.round(difference / item.ms),
        item.unit
      );
    }
  }

  return formatter.format(0, 'second');
}

/* =========================================================
   3. COMPARACIÓN DE FECHAS
========================================================= */

/**
 * Comprueba si dos fechas pertenecen al mismo día local.
 */
export function isSameDay(
  first: DateInput,
  second: DateInput
): boolean {
  const a = toDate(first);
  const b = toDate(second);

  if (!a || !b) return false;

  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isSameMonth(
  first: DateInput,
  second: DateInput
): boolean {
  const a = toDate(first);
  const b = toDate(second);

  if (!a || !b) return false;

  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth()
  );
}

export function isSameYear(
  first: DateInput,
  second: DateInput
): boolean {
  const a = toDate(first);
  const b = toDate(second);

  return !!a && !!b &&
    a.getFullYear() === b.getFullYear();
}

export function isBefore(
  first: DateInput,
  second: DateInput
): boolean {
  const a = toDate(first);
  const b = toDate(second);

  return !!a && !!b && a.getTime() < b.getTime();
}

export function isAfter(
  first: DateInput,
  second: DateInput
): boolean {
  const a = toDate(first);
  const b = toDate(second);

  return !!a && !!b && a.getTime() > b.getTime();
}

export function isBetween(
  value: DateInput,
  start: DateInput,
  end: DateInput,
  inclusive = true
): boolean {
  const date = toDate(value);
  const from = toDate(start);
  const to = toDate(end);

  if (!date || !from || !to) return false;

  const time = date.getTime();
  const min = Math.min(from.getTime(), to.getTime());
  const max = Math.max(from.getTime(), to.getTime());

  return inclusive
    ? time >= min && time <= max
    : time > min && time < max;
}

export function isToday(value: DateInput): boolean {
  return isSameDay(value, new Date());
}

export function isPast(value: DateInput): boolean {
  return isBefore(value, new Date());
}

export function isFuture(value: DateInput): boolean {
  return isAfter(value, new Date());
}

export function isWeekend(value: DateInput): boolean {
  const date = toDate(value);

  return !!date &&
    (date.getDay() === 0 || date.getDay() === 6);
}

/* =========================================================
   4. INICIO Y FIN DE PERIODOS
========================================================= */

export function startOfDay(value: DateInput): Date | null {
  const date = toDate(value);

  if (!date) return null;

  date.setHours(0, 0, 0, 0);

  return date;
}

export function endOfDay(value: DateInput): Date | null {
  const date = toDate(value);

  if (!date) return null;

  date.setHours(23, 59, 59, 999);

  return date;
}

export function startOfWeek(
  value: DateInput,
  weekStartsOn = 1
): Date | null {
  const date = startOfDay(value);

  if (!date) return null;

  const day = date.getDay();
  const offset = (day - weekStartsOn + 7) % 7;

  date.setDate(date.getDate() - offset);

  return date;
}

export function endOfWeek(
  value: DateInput,
  weekStartsOn = 1
): Date | null {
  const start = startOfWeek(value, weekStartsOn);

  if (!start) return null;

  start.setDate(start.getDate() + 6);
  start.setHours(23, 59, 59, 999);

  return start;
}

export function startOfMonth(value: DateInput): Date | null {
  const date = toDate(value);

  if (!date) return null;

  date.setDate(1);
  date.setHours(0, 0, 0, 0);

  return date;
}

export function endOfMonth(value: DateInput): Date | null {
  const date = toDate(value);

  if (!date) return null;

  date.setMonth(date.getMonth() + 1, 0);
  date.setHours(23, 59, 59, 999);

  return date;
}

export function startOfYear(value: DateInput): Date | null {
  const date = toDate(value);

  if (!date) return null;

  date.setMonth(0, 1);
  date.setHours(0, 0, 0, 0);

  return date;
}

export function endOfYear(value: DateInput): Date | null {
  const date = toDate(value);

  if (!date) return null;

  date.setMonth(11, 31);
  date.setHours(23, 59, 59, 999);

  return date;
}

/* =========================================================
   5. OPERACIONES ARITMÉTICAS
========================================================= */

/**
 * Añade días naturales, conservando la hora local.
 */
export function addDays(
  value: DateInput,
  amount: number
): Date | null {
  const date = toDate(value);

  if (!date || !Number.isInteger(amount)) return null;

  date.setDate(date.getDate() + amount);

  return date;
}

export function subtractDays(
  value: DateInput,
  amount: number
): Date | null {
  return addDays(value, -Math.abs(amount));
}

/**
 * Añade meses conservando el día cuando es posible.
 * Si el día no existe en el mes destino, utiliza el último día.
 */
export function addMonths(
  value: DateInput,
  amount: number
): Date | null {
  const date = toDate(value);

  if (!date || !Number.isInteger(amount)) return null;

  const originalDay = date.getDate();

  date.setDate(1);
  date.setMonth(date.getMonth() + amount);

  const lastDay = new Date(
    date.getFullYear(),
    date.getMonth() + 1,
    0
  ).getDate();

  date.setDate(Math.min(originalDay, lastDay));

  return date;
}

export function addYears(
  value: DateInput,
  amount: number
): Date | null {
  const date = toDate(value);

  if (!date || !Number.isInteger(amount)) return null;

  const originalMonth = date.getMonth();
  const originalDay = date.getDate();

  date.setDate(1);
  date.setFullYear(date.getFullYear() + amount);

  const lastDay = new Date(
    date.getFullYear(),
    originalMonth + 1,
    0
  ).getDate();

  date.setMonth(originalMonth);
  date.setDate(Math.min(originalDay, lastDay));

  return date;
}

export function addTime(
  value: DateInput,
  amount: number,
  unit: Exclude<DateUnit, 'days' | 'weeks'>
): Date | null {
  const date = toDate(value);

  if (!date || !Number.isFinite(amount)) return null;

  const factors = {
    milliseconds: 1,
    seconds: 1000,
    minutes: 60000,
    hours: 3600000
  };

  return new Date(date.getTime() + amount * factors[unit]);
}

/**
 * Diferencia exacta entre dos instantes.
 */
export function diffIn(
  first: DateInput,
  second: DateInput,
  unit: DateUnit = 'milliseconds'
): number | null {
  const a = toDate(first);
  const b = toDate(second);

  if (!a || !b) return null;

  const factors: Record<DateUnit, number> = {
    milliseconds: 1,
    seconds: 1000,
    minutes: 60000,
    hours: 3600000,
    days: 86400000,
    weeks: 604800000
  };

  return (a.getTime() - b.getTime()) / factors[unit];
}

/**
 * Diferencia de días naturales entre dos fechas locales.
 * No se ve afectada por cambios de horario de verano.
 */
export function diffCalendarDays(
  first: DateInput,
  second: DateInput
): number | null {
  const a = toDate(first);
  const b = toDate(second);

  if (!a || !b) return null;

  const utcA = Date.UTC(
    a.getFullYear(),
    a.getMonth(),
    a.getDate()
  );

  const utcB = Date.UTC(
    b.getFullYear(),
    b.getMonth(),
    b.getDate()
  );

  return Math.round((utcA - utcB) / 86400000);
}

/* =========================================================
   6. INFORMACIÓN Y CÁLCULOS
========================================================= */

/**
 * Calcula la edad en años.
 */
export function calculateAge(
  birthDate: DateInput,
  referenceDate: DateInput = new Date()
): number | null {
  const birth = toDate(birthDate);
  const reference = toDate(referenceDate);

  if (!birth || !reference || birth > reference) {
    return null;
  }

  let age = reference.getFullYear() - birth.getFullYear();

  const hasHadBirthday =
    reference.getMonth() > birth.getMonth() ||
    (
      reference.getMonth() === birth.getMonth() &&
      reference.getDate() >= birth.getDate()
    );

  if (!hasHadBirthday) {
    age--;
  }

  return age;
}

/**
 * Número de días de un mes.
 */
export function daysInMonth(
  year: number,
  month: number
): number {
  return new Date(year, month, 0).getDate();
}

/**
 * Obtiene el número de semana ISO 8601 (1-53).
 */
export function getISOWeek(value: DateInput): number | null {
  const date = toDate(value);

  if (!date) return null;

  const utcDate = new Date(Date.UTC(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  ));

  const day = utcDate.getUTCDay() || 7;

  utcDate.setUTCDate(
    utcDate.getUTCDate() + 4 - day
  );

  const yearStart = new Date(
    Date.UTC(utcDate.getUTCFullYear(), 0, 1)
  );

  return Math.ceil(
    ((utcDate.getTime() - yearStart.getTime()) / 86400000 + 1) / 7
  );
}

/**
 * Obtiene el año, mes y día de una fecha.
 */
export function getDateParts(value: DateInput): {
  year: number;
  month: number;
  day: number;
  hours: number;
  minutes: number;
  seconds: number;
} | null {
  const date = toDate(value);

  if (!date) return null;

  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    hours: date.getHours(),
    minutes: date.getMinutes(),
    seconds: date.getSeconds()
  };
}

/* =========================================================
   7. RANGOS DE FECHAS
========================================================= */

export function getTodayRange(): DateRange {
  return {
    start: startOfDay(new Date())!,
    end: endOfDay(new Date())!
  };
}

export function getYesterdayRange(): DateRange {
  const yesterday = addDays(new Date(), -1)!;

  return {
    start: startOfDay(yesterday)!,
    end: endOfDay(yesterday)!
  };
}

export function getCurrentWeekRange(): DateRange {
  const now = new Date();

  return {
    start: startOfWeek(now)!,
    end: endOfWeek(now)!
  };
}

export function getCurrentMonthRange(): DateRange {
  const now = new Date();

  return {
    start: startOfMonth(now)!,
    end: endOfMonth(now)!
  };
}

export function getCurrentYearRange(): DateRange {
  const now = new Date();

  return {
    start: startOfYear(now)!,
    end: endOfYear(now)!
  };
}

/**
 * Crea un rango de fechas validando sus extremos.
 */
export function createDateRange(
  start: DateInput,
  end: DateInput
): DateRange | null {
  const from = startOfDay(start);
  const to = endOfDay(end);

  if (!from || !to || from > to) return null;

  return { start: from, end: to };
}

/* =========================================================
   8. ZONA HORARIA
========================================================= */

/**
 * Devuelve la zona horaria configurada en el navegador.
 */
export function getLocalTimeZone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

/**
 * Formatea un instante en una zona horaria concreta.
 *
 * Ejemplo: Europe/Madrid, UTC, America/Mexico_City.
 */
export function formatInTimeZone(
  value: DateInput,
  timeZone: string,
  options: DateFormatOptions = {}
): string {
  const date = toDate(value);

  if (!date) return '';

  const { locale = 'es-ES', ...formatOptions } = options;

  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone,
    ...formatOptions
  }).format(date);
}

/**
 * Devuelve el desplazamiento UTC local en minutos.
 */
export function getTimezoneOffset(
  value: DateInput = new Date()
): number | null {
  const date = toDate(value);

  return date ? date.getTimezoneOffset() : null;
}

/* =========================================================
   9. UTILIDADES DE FILTRADO Y ORDENACIÓN
========================================================= */

/**
 * Ordena fechas de menor a mayor.
 * Los valores inválidos se colocan al final.
 */
export function sortDates(
  values: DateInput[],
  descending = false
): DateInput[] {
  return [...values].sort((a, b) => {
    const dateA = toDate(a);
    const dateB = toDate(b);

    if (!dateA && !dateB) return 0;
    if (!dateA) return 1;
    if (!dateB) return -1;

    return descending
      ? dateB.getTime() - dateA.getTime()
      : dateA.getTime() - dateB.getTime();
  });
}

/**
 * Filtra fechas comprendidas en un rango.
 */
export function filterByDateRange<T>(
  items: T[],
  selector: (item: T) => DateInput,
  start: DateInput,
  end: DateInput
): T[] {
  const range = createDateRange(start, end);

  if (!range) return [];

  return items.filter(item => {
    const date = toDate(selector(item));

    return !!date &&
      date >= range.start &&
      date <= range.end;
  });
}

/**
 * Devuelve la fecha más antigua o más reciente.
 */
export function minDate(values: DateInput[]): Date | null {
  const dates = values
    .map(toDate)
    .filter((date): date is Date => date !== null);

  if (!dates.length) return null;

  return new Date(Math.min(...dates.map(d => d.getTime())));
}

export function maxDate(values: DateInput[]): Date | null {
  const dates = values
    .map(toDate)
    .filter((date): date is Date => date !== null);

  if (!dates.length) return null;

  return new Date(Math.max(...dates.map(d => d.getTime())));
}
