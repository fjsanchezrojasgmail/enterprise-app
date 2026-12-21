
/**
 * NUMBER UTILS
 * Utilidades generales para trabajar con números.
 *
 * No depende de Angular ni de librerías externas.
 */

/* =========================================================
   1. VALIDACIÓN Y CONVERSIÓN
========================================================= */

/**
 * Comprueba si un valor es un número finito.
 */
export function isValidNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

/**
 * Comprueba si un valor es un entero.
 */
export function isInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value);
}

/**
 * Comprueba si una cadena representa un número válido.
 */
export function isNumericString(value: string): boolean {
  const normalized = value.trim();

  return normalized !== '' && Number.isFinite(Number(normalized));
}

/**
 * Convierte un valor a número.
 * Devuelve null si no es válido.
 */
export function toNumber(value: unknown): number | null {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }

  if (typeof value === 'string') {
    const normalized = value.trim();

    if (!normalized) return null;

    const number = Number(normalized);

    return Number.isFinite(number) ? number : null;
  }

  return null;
}

/**
 * Convierte un valor a entero.
 */
export function toInteger(value: unknown): number | null {
  const number = toNumber(value);

  return number === null ? null : Math.trunc(number);
}

/**
 * Convierte un valor a número con valor alternativo.
 */
export function toNumberOrDefault(
  value: unknown,
  defaultValue = 0
): number {
  return toNumber(value) ?? defaultValue;
}

/**
 * Convierte una cadena con formato decimal español.
 *
 * Ejemplo: "1.234,56" -> 1234.56
 *
 * No interpreta símbolos monetarios.
 */
export function parseSpanishNumber(value: string): number | null {
  const normalized = value.trim().replace(/\s/g, '');

  if (!normalized) return null;

  // Formato: 1.234,56 / 1234,56 / -1234,56
  const spanishPattern =
    /^-?(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d+)?$/;

  if (!spanishPattern.test(normalized)) {
    return null;
  }

  const number = Number(
    normalized.replace(/\./g, '').replace(',', '.')
  );

  return Number.isFinite(number) ? number : null;
}

/**
 * Convierte un número a cadena sin decimales innecesarios.
 */
export function numberToString(value: number): string {
  return Number.isFinite(value) ? String(value) : '';
}

/* =========================================================
   2. REDONDEO Y PRECISIÓN
========================================================= */

/**
 * Redondea un número a una cantidad de decimales.
 */
export function round(
  value: number,
  decimals = 2
): number {
  if (!Number.isFinite(value)) return 0;

  const factor = Math.pow(10, decimals);

  return Math.round((value + Number.EPSILON) * factor) / factor;
}

/**
 * Redondea siempre hacia arriba.
 */
export function roundUp(
  value: number,
  decimals = 2
): number {
  if (!Number.isFinite(value)) return 0;

  const factor = Math.pow(10, decimals);

  return Math.ceil(value * factor) / factor;
}

/**
 * Redondea siempre hacia abajo.
 */
export function roundDown(
  value: number,
  decimals = 2
): number {
  if (!Number.isFinite(value)) return 0;

  const factor = Math.pow(10, decimals);

  return Math.floor(value * factor) / factor;
}

/**
 * Trunca decimales sin redondear.
 */
export function truncateDecimals(
  value: number,
  decimals = 2
): number {
  if (!Number.isFinite(value)) return 0;

  const factor = Math.pow(10, decimals);

  return Math.trunc(value * factor) / factor;
}

/**
 * Obtiene la parte entera de un número.
 */
export function integerPart(value: number): number {
  return Math.trunc(value);
}

/**
 * Obtiene la parte decimal positiva de un número.
 */
export function decimalPart(value: number): number {
  if (!Number.isFinite(value)) return 0;

  return round(Math.abs(value) - Math.floor(Math.abs(value)), 10);
}

/**
 * Comprueba si dos números son prácticamente iguales.
 */
export function approximatelyEqual(
  first: number,
  second: number,
  epsilon = Number.EPSILON
): boolean {
  return Math.abs(first - second) <= epsilon;
}

/* =========================================================
   3. OPERACIONES MATEMÁTICAS
========================================================= */

/**
 * Suma varios números.
 */
export function sum(...values: number[]): number {
  return values.reduce((total, value) =>
    total + (Number.isFinite(value) ? value : 0), 0);
}

/**
 * Resta dos números.
 */
export function subtract(first: number, second: number): number {
  return first - second;
}

/**
 * Multiplica varios números.
 */
export function multiply(...values: number[]): number {
  return values.reduce((total, value) =>
    total * value, 1);
}

/**
 * Divide dos números.
 */
export function divide(
  numerator: number,
  denominator: number
): number | null {
  if (
    !Number.isFinite(numerator) ||
    !Number.isFinite(denominator) ||
    denominator === 0
  ) {
    return null;
  }

  return numerator / denominator;
}

/**
 * Calcula el módulo de dos números.
 */
export function modulo(
  first: number,
  second: number
): number | null {
  if (!Number.isFinite(first) ||
      !Number.isFinite(second) ||
      second === 0) {
    return null;
  }

  return first % second;
}

/**
 * Calcula una potencia.
 */
export function power(
  base: number,
  exponent: number
): number | null {
  const result = Math.pow(base, exponent);

  return Number.isFinite(result) ? result : null;
}

/**
 * Calcula la raíz cuadrada.
 */
export function squareRoot(value: number): number | null {
  if (!Number.isFinite(value) || value < 0) {
    return null;
  }

  return Math.sqrt(value);
}

/**
 * Valor absoluto.
 */
export function absolute(value: number): number {
  return Math.abs(value);
}

/**
 * Cambia el signo de un número.
 */
export function negate(value: number): number {
  return -value;
}

/* =========================================================
   4. PORCENTAJES
========================================================= */

/**
 * Calcula el porcentaje de una cantidad.
 *
 * Ejemplo: 21% de 100 = 21.
 */
export function percentageOf(
  amount: number,
  percentage: number
): number {
  return amount * percentage / 100;
}

/**
 * Calcula qué porcentaje representa una cantidad respecto a otra.
 */
export function calculatePercentage(
  part: number,
  total: number
): number | null {
  if (total === 0) return null;

  return (part / total) * 100;
}

/**
 * Incrementa una cantidad en un porcentaje.
 */
export function increaseByPercentage(
  amount: number,
  percentage: number
): number {
  return amount * (1 + percentage / 100);
}

/**
 * Reduce una cantidad en un porcentaje.
 */
export function decreaseByPercentage(
  amount: number,
  percentage: number
): number {
  return amount * (1 - percentage / 100);
}

/**
 * Calcula el cambio porcentual entre dos valores.
 */
export function percentageChange(
  oldValue: number,
  newValue: number
): number | null {
  if (oldValue === 0) return null;

  return ((newValue - oldValue) / Math.abs(oldValue)) * 100;
}

/**
 * Calcula el descuento aplicado.
 */
export function calculateDiscount(
  price: number,
  discountPercentage: number
): number {
  return price * discountPercentage / 100;
}

/**
 * Calcula el precio final después de aplicar un descuento.
 */
export function priceAfterDiscount(
  price: number,
  discountPercentage: number
): number {
  return price - calculateDiscount(price, discountPercentage);
}

/* =========================================================
   5. RANGOS Y LÍMITES
========================================================= */

/**
 * Limita un número entre un mínimo y un máximo.
 */
export function clamp(
  value: number,
  min: number,
  max: number
): number {
  if (min > max) {
    throw new RangeError('El mínimo no puede superar al máximo.');
  }

  return Math.min(Math.max(value, min), max);
}

/**
 * Comprueba si un número está dentro de un rango.
 */
export function numberIsBetween(
  value: number,
  min: number,
  max: number,
  inclusive = true
): boolean {
  if (min > max) return false;

  return inclusive
    ? value >= min && value <= max
    : value > min && value < max;
}

/**
 * Convierte un valor de un rango a otro.
 */
export function mapRange(
  value: number,
  inputMin: number,
  inputMax: number,
  outputMin: number,
  outputMax: number
): number | null {
  if (inputMin === inputMax) return null;

  return (
    (value - inputMin) *
    (outputMax - outputMin) /
    (inputMax - inputMin)
  ) + outputMin;
}

/**
 * Comprueba si un número es positivo.
 */
export function isPositive(value: number): boolean {
  return value > 0;
}

/**
 * Comprueba si un número es negativo.
 */
export function isNegative(value: number): boolean {
  return value < 0;
}

/**
 * Comprueba si un número es cero.
 */
export function isZero(value: number): boolean {
  return value === 0;
}

/* =========================================================
   6. ESTADÍSTICAS
========================================================= */

/**
 * Calcula la media aritmética.
 */
export function average(values: number[]): number | null {
  const valid = values.filter(Number.isFinite);

  if (!valid.length) return null;

  return sum(...valid) / valid.length;
}

/**
 * Calcula la mediana.
 */
export function median(values: number[]): number | null {
  const valid = values
    .filter(Number.isFinite)
    .sort((a, b) => a - b);

  if (!valid.length) return null;

  const middle = Math.floor(valid.length / 2);

  return valid.length % 2 === 0
    ? (valid[middle - 1] + valid[middle]) / 2
    : valid[middle];
}

/**
 * Devuelve el valor mínimo.
 */
export function min(values: number[]): number | null {
  const valid = values.filter(Number.isFinite);

  return valid.length ? Math.min(...valid) : null;
}

/**
 * Devuelve el valor máximo.
 */
export function max(values: number[]): number | null {
  const valid = values.filter(Number.isFinite);

  return valid.length ? Math.max(...valid) : null;
}

/**
 * Calcula la suma de un array.
 */
export function sumArray(values: number[]): number {
  return sum(...values);
}

/**
 * Calcula la varianza poblacional.
 */
export function variance(values: number[]): number | null {
  const avg = average(values);

  if (avg === null) return null;

  const valid = values.filter(Number.isFinite);

  return average(valid.map(value => Math.pow(value - avg, 2)));
}

/**
 * Calcula la desviación estándar poblacional.
 */
export function standardDeviation(
  values: number[]
): number | null {
  const result = variance(values);

  return result === null ? null : Math.sqrt(result);
}

/**
 * Calcula la desviación estándar muestral.
 */
export function sampleStandardDeviation(
  values: number[]
): number | null {
  const valid = values.filter(Number.isFinite);

  if (valid.length < 2) return null;

  const avg = average(valid)!;

  const squaredDifferences = valid.map(value =>
    Math.pow(value - avg, 2)
  );

  return Math.sqrt(
    sum(...squaredDifferences) / (valid.length - 1)
  );
}

/**
 * Calcula la suma acumulada.
 */
export function cumulativeSum(values: number[]): number[] {
  let total = 0;

  return values.map(value => {
    total += Number.isFinite(value) ? value : 0;
    return total;
  });
}

/* =========================================================
   7. ORDENACIÓN Y FILTRADO
========================================================= */

/**
 * Ordena números de menor a mayor.
 */
export function sortNumbers(
  values: number[],
  descending = false
): number[] {
  return [...values]
    .filter(Number.isFinite)
    .sort((a, b) =>
      descending ? b - a : a - b
    );
}

/**
 * Elimina duplicados.
 */
export function uniqueNumbers(values: number[]): number[] {
  return [...new Set(values)];
}

/**
 * Filtra números por un rango.
 */
export function filterByRange(
  values: number[],
  minValue: number,
  maxValue: number
): number[] {
  return values.filter(value =>
    Number.isFinite(value) &&
    numberIsBetween(value, minValue, maxValue)
  );
}

/**
 * Devuelve los números pares.
 */
export function getEvenNumbers(values: number[]): number[] {
  return values.filter(value =>
    Number.isInteger(value) && value % 2 === 0
  );
}

/**
 * Devuelve los números impares.
 */
export function getOddNumbers(values: number[]): number[] {
  return values.filter(value =>
    Number.isInteger(value) && Math.abs(value % 2) === 1
  );
}

/* =========================================================
   8. FORMATEO INTERNACIONAL
========================================================= */

/**
 * Formatea un número con Intl.NumberFormat.
 */
export function formatNumber(
  value: number,
  locale = 'es-ES',
  options: Intl.NumberFormatOptions = {}
): string {
  if (!Number.isFinite(value)) return '';

  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 2,
    ...options
  }).format(value);
}

/**
 * Formatea un número con una cantidad fija de decimales.
 */
export function formatFixed(
  value: number,
  decimals = 2
): string {
  if (!Number.isFinite(value)) return '';

  return value.toFixed(decimals);
}

/**
 * Formatea un número como porcentaje.
 *
 * Ejemplo: 0.25 -> 25 %.
 */
export function formatPercentage(
  value: number,
  locale = 'es-ES',
  decimals = 2
): string {
  if (!Number.isFinite(value)) return '';

  return new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals
  }).format(value);
}

/**
 * Formatea un número de forma compacta.
 *
 * Ejemplo: 1500000 -> 1,5 M (según locale).
 */
export function formatCompact(
  value: number,
  locale = 'es-ES',
  maximumFractionDigits = 1
): string {
  if (!Number.isFinite(value)) return '';

  return new Intl.NumberFormat(locale, {
    notation: 'compact',
    maximumFractionDigits
  }).format(value);
}

/**
 * Formatea un número con separadores de miles.
 */
export function formatThousands(
  value: number,
  locale = 'es-ES'
): string {
  return formatNumber(value, locale, {
    useGrouping: true,
    maximumFractionDigits: 0
  });
}

/* =========================================================
   9. GENERACIÓN DE SECUENCIAS Y ALEATORIOS
========================================================= */

/**
 * Genera una secuencia numérica.
 *
 * Ejemplo: range(1, 5) -> [1, 2, 3, 4, 5]
 */
export function range(
  start: number,
  end: number,
  step = 1
): number[] {
  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    !Number.isFinite(step) ||
    step === 0 ||
    (end - start) * step < 0
  ) {
    return [];
  }

  const result: number[] = [];

  for (
    let value = start;
    step > 0 ? value <= end : value >= end;
    value += step
  ) {
    result.push(round(value, 12));
  }

  return result;
}

/**
 * Genera un número entero aleatorio entre mínimo y máximo,
 * ambos incluidos.
 */
export function randomInteger(
  minValue: number,
  maxValue: number
): number {
  const min = Math.ceil(minValue);
  const max = Math.floor(maxValue);

  if (min > max) {
    throw new RangeError('Rango aleatorio no válido.');
  }

  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Genera un número decimal aleatorio.
 */
export function randomNumber(
  minValue: number,
  maxValue: number,
  decimals = 2
): number {
  const value = Math.random() * (maxValue - minValue) + minValue;

  return round(value, decimals);
}

/* =========================================================
   10. CÁLCULOS FINANCIEROS BÁSICOS
========================================================= */

/**
 * Calcula el importe de un impuesto.
 */
export function calculateTax(
  amount: number,
  taxPercentage: number
): number {
  return percentageOf(amount, taxPercentage);
}

/**
 * Añade un impuesto a una cantidad.
 */
export function addTax(
  amount: number,
  taxPercentage: number
): number {
  return amount + calculateTax(amount, taxPercentage);
}

/**
 * Extrae el impuesto incluido en un precio final.
 */
export function extractTax(
  totalAmount: number,
  taxPercentage: number
): number | null {
  const divisor = 1 + taxPercentage / 100;

  if (divisor <= 0) return null;

  return totalAmount - totalAmount / divisor;
}

/**
 * Calcula la base imponible a partir de un total con impuesto.
 */
export function extractTaxBase(
  totalAmount: number,
  taxPercentage: number
): number | null {
  const divisor = 1 + taxPercentage / 100;

  if (divisor <= 0) return null;

  return totalAmount / divisor;
}

/**
 * Calcula el margen comercial porcentual sobre el precio de venta.
 */
export function calculateMargin(
  cost: number,
  sellingPrice: number
): number | null {
  if (sellingPrice === 0) return null;

  return ((sellingPrice - cost) / sellingPrice) * 100;
}

/**
 * Calcula el recargo sobre el coste.
 */
export function calculateMarkup(
  cost: number,
  sellingPrice: number
): number | null {
  if (cost === 0) return null;

  return ((sellingPrice - cost) / cost) * 100;
}

/* =========================================================
   11. OPERACIONES CON PRECISIÓN EN CÉNTIMOS
========================================================= */

/**
 * Convierte una cantidad monetaria a unidades menores.
 *
 * Para EUR: euros -> céntimos.
 * Ejemplo: 12.35 -> 1235.
 */
export function toMinorUnits(
  amount: number,
  decimals = 2
): number {
  if (!Number.isFinite(amount)) return 0;

  return Math.round(
    (amount + Math.sign(amount) * Number.EPSILON) *
    Math.pow(10, decimals)
  );
}

/**
 * Convierte unidades menores a unidades principales.
 *
 * Ejemplo: 1235 -> 12.35.
 */
export function fromMinorUnits(
  amount: number,
  decimals = 2
): number {
  if (!Number.isFinite(amount)) return 0;

  return amount / Math.pow(10, decimals);
}

/**
 * Suma cantidades monetarias utilizando unidades menores.
 */
export function sumMoney(
  ...amounts: number[]
): number {
  const cents = amounts.reduce(
    (total, amount) => total + toMinorUnits(amount),
    0
  );

  return fromMinorUnits(cents);
}

/**
 * Multiplica un importe por una cantidad y redondea a céntimos.
 */
export function multiplyMoney(
  unitPrice: number,
  quantity: number
): number {
  return fromMinorUnits(
    toMinorUnits(unitPrice) * quantity
  );
}

/**
 * Calcula un descuento monetario y redondea a céntimos.
 */
export function calculateMoneyDiscount(
  amount: number,
  percentage: number
): number {
  return fromMinorUnits(
    toMinorUnits(amount * percentage / 100)
  );
}
