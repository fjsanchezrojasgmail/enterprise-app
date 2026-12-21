
/**
 * CURRENCY UTILS
 * Utilidades para trabajar con monedas e importes económicos.
 *
 * No depende de Angular ni de librerías externas.
 */

/* =========================================================
   1. TIPOS Y CONFIGURACIÓN
========================================================= */

/**
 * Código ISO 4217 de una moneda.
 */
export type CurrencyCode = string;

/**
 * Opciones para formatear importes.
 */
export interface CurrencyFormatOptions {
  locale?: string;
  currency?: CurrencyCode;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
  currencyDisplay?: 'symbol' | 'narrowSymbol' | 'code' | 'name';
  currencySign?: 'standard' | 'accounting';
  useGrouping?: boolean;
}

/**
 * Configuración de una moneda.
 */
export interface CurrencyInfo {
  code: CurrencyCode;
  name: string;
  symbol: string;
  decimals: number;
}

/**
 * Monedas habituales.
 * Los datos son orientativos y pueden ampliarse.
 */
export const COMMON_CURRENCIES: Record<string, CurrencyInfo> = {
  EUR: {
    code: 'EUR',
    name: 'Euro',
    symbol: '€',
    decimals: 2
  },
  USD: {
    code: 'USD',
    name: 'Dólar estadounidense',
    symbol: '$',
    decimals: 2
  },
  GBP: {
    code: 'GBP',
    name: 'Libra esterlina',
    symbol: '£',
    decimals: 2
  },
  CHF: {
    code: 'CHF',
    name: 'Franco suizo',
    symbol: 'CHF',
    decimals: 2
  },
  JPY: {
    code: 'JPY',
    name: 'Yen japonés',
    symbol: '¥',
    decimals: 0
  },
  CNY: {
    code: 'CNY',
    name: 'Yuan chino',
    symbol: '¥',
    decimals: 2
  },
  CAD: {
    code: 'CAD',
    name: 'Dólar canadiense',
    symbol: '$',
    decimals: 2
  },
  AUD: {
    code: 'AUD',
    name: 'Dólar australiano',
    symbol: '$',
    decimals: 2
  },
  MXN: {
    code: 'MXN',
    name: 'Peso mexicano',
    symbol: '$',
    decimals: 2
  },
  BRL: {
    code: 'BRL',
    name: 'Real brasileño',
    symbol: 'R$',
    decimals: 2
  },
  INR: {
    code: 'INR',
    name: 'Rupia india',
    symbol: '₹',
    decimals: 2
  }
};

/* =========================================================
   2. VALIDACIÓN DE MONEDAS
========================================================= */

/**
 * Comprueba si un código de moneda tiene formato ISO 4217.
 * La comprobación de existencia se realiza mediante Intl.
 */
export function isCurrencyCode(value: string): boolean {
  if (!/^[A-Za-z]{3}$/.test(value)) {
    return false;
  }

  try {
    new Intl.NumberFormat('en', {
      style: 'currency',
      currency: value.toUpperCase()
    });

    return true;
  } catch {
    return false;
  }
}

/**
 * Normaliza un código de moneda.
 */
export function normalizeCurrencyCode(
  currency: string
): string {
  return currency.trim().toUpperCase();
}

/**
 * Comprueba si un importe es válido.
 */
export function isValidAmount(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

/**
 * Comprueba si un importe es positivo.
 */
export function isPositiveAmount(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

/**
 * Comprueba si un importe es negativo.
 */
export function isNegativeAmount(value: number): boolean {
  return Number.isFinite(value) && value < 0;
}

/* =========================================================
   3. INFORMACIÓN DE MONEDAS
========================================================= */

/**
 * Obtiene información de una moneda conocida.
 */
export function getCurrencyInfo(
  currency: CurrencyCode
): CurrencyInfo | null {
  const code = normalizeCurrencyCode(currency);

  return COMMON_CURRENCIES[code] ?? null;
}

/**
 * Obtiene el símbolo de una moneda.
 */
export function getCurrencySymbol(
  currency: CurrencyCode,
  locale = 'es-ES'
): string {
  try {
    const parts = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: normalizeCurrencyCode(currency),
      currencyDisplay: 'narrowSymbol'
    }).formatToParts(0);

    return parts.find(part => part.type === 'currency')?.value ?? '';
  } catch {
    return '';
  }
}

/**
 * Obtiene el nombre localizado de una moneda.
 */
export function getCurrencyName(
  currency: CurrencyCode,
  locale = 'es-ES'
): string {
  try {
    return new Intl.DisplayNames([locale], {
      type: 'currency'
    }).of(normalizeCurrencyCode(currency)) ?? currency;
  } catch {
    return currency;
  }
}

/**
 * Obtiene el número de decimales habituales de una moneda.
 */
export function getCurrencyDecimals(
  currency: CurrencyCode
): number {
  try {
    return new Intl.NumberFormat('en', {
      style: 'currency',
      currency: normalizeCurrencyCode(currency)
    }).resolvedOptions().maximumFractionDigits!;
  } catch {
    return 2;
  }
}

/* =========================================================
   4. FORMATEO DE MONEDAS
========================================================= */

/**
 * Formatea un importe como moneda.
 *
 * Ejemplo:
 * formatCurrency(1234.56) -> 1.234,56 €
 */
export function formatCurrency(
  amount: number,
  options: CurrencyFormatOptions = {}
): string {
  if (!Number.isFinite(amount)) return '';

  const {
    locale = 'es-ES',
    currency = 'EUR',
    minimumFractionDigits,
    maximumFractionDigits,
    currencyDisplay = 'symbol',
    currencySign = 'standard',
    useGrouping = true
  } = options;

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: normalizeCurrencyCode(currency),
      currencyDisplay,
      currencySign,
      useGrouping,
      minimumFractionDigits,
      maximumFractionDigits
    }).format(amount);
  } catch {
    return '';
  }
}

/**
 * Formatea euros.
 */
export function formatEuro(
  amount: number,
  locale = 'es-ES'
): string {
  return formatCurrency(amount, {
    locale,
    currency: 'EUR'
  });
}

/**
 * Formatea dólares estadounidenses.
 */
export function formatDollar(
  amount: number,
  locale = 'es-ES'
): string {
  return formatCurrency(amount, {
    locale,
    currency: 'USD'
  });
}

/**
 * Formatea libras esterlinas.
 */
export function formatPound(
  amount: number,
  locale = 'es-ES'
): string {
  return formatCurrency(amount, {
    locale,
    currency: 'GBP'
  });
}

/**
 * Formatea un importe sin mostrar el símbolo.
 */
export function formatCurrencyValue(
  amount: number,
  currency: CurrencyCode = 'EUR',
  locale = 'es-ES'
): string {
  if (!Number.isFinite(amount)) return '';

  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: getCurrencyDecimals(currency),
    maximumFractionDigits: getCurrencyDecimals(currency)
  }).format(amount);
}

/**
 * Formatea el importe mostrando el código ISO.
 *
 * Ejemplo: 1.234,56 EUR.
 */
export function formatCurrencyCode(
  amount: number,
  currency: CurrencyCode = 'EUR',
  locale = 'es-ES'
): string {
  return formatCurrency(amount, {
    currency,
    locale,
    currencyDisplay: 'code'
  });
}

/**
 * Formatea el importe con nombre de moneda.
 *
 * Ejemplo: 1.234,56 euros.
 */
export function formatCurrencyName(
  amount: number,
  currency: CurrencyCode = 'EUR',
  locale = 'es-ES'
): string {
  return formatCurrency(amount, {
    currency,
    locale,
    currencyDisplay: 'name'
  });
}

/**
 * Formatea importes negativos con paréntesis.
 */
export function formatAccountingCurrency(
  amount: number,
  currency: CurrencyCode = 'EUR',
  locale = 'es-ES'
): string {
  return formatCurrency(amount, {
    currency,
    locale,
    currencySign: 'accounting'
  });
}

/* =========================================================
   5. CONVERSIÓN ENTRE UNIDADES MONETARIAS
========================================================= */

/**
 * Convierte una cantidad a unidades menores.
 *
 * EUR: euros -> céntimos.
 * JPY: yenes -> unidades menores según su escala monetaria.
 */
export function toMinorCurrencyUnits(
  amount: number,
  currency: CurrencyCode = 'EUR'
): number {
  if (!Number.isFinite(amount)) return 0;

  const decimals = getCurrencyDecimals(currency);

  return Math.round(
    (amount + Math.sign(amount) * Number.EPSILON) *
    Math.pow(10, decimals)
  );
}

/**
 * Convierte unidades menores a unidades principales.
 */
export function fromMinorCurrencyUnits(
  amount: number,
  currency: CurrencyCode = 'EUR'
): number {
  if (!Number.isFinite(amount)) return 0;

  const decimals = getCurrencyDecimals(currency);

  return amount / Math.pow(10, decimals);
}

/**
 * Redondea un importe según los decimales habituales de su moneda.
 */
export function roundCurrency(
  amount: number,
  currency: CurrencyCode = 'EUR'
): number {
  return fromMinorCurrencyUnits(
    toMinorCurrencyUnits(amount, currency),
    currency
  );
}

/**
 * Trunca un importe según los decimales de su moneda.
 */
export function truncateCurrency(
  amount: number,
  currency: CurrencyCode = 'EUR'
): number {
  if (!Number.isFinite(amount)) return 0;

  const decimals = getCurrencyDecimals(currency);
  const factor = Math.pow(10, decimals);

  return Math.trunc(amount * factor) / factor;
}

/* =========================================================
   6. OPERACIONES MONETARIAS
========================================================= */

/**
 * Suma importes de una misma moneda.
 */
export function addCurrency(
  ...amounts: number[]
): number {
  const totalMinor = amounts.reduce(
    (total, amount) => total + toMinorCurrencyUnits(amount),
    0
  );

  return fromMinorCurrencyUnits(totalMinor);
}

/**
 * Resta dos importes.
 */
export function subtractCurrency(
  first: number,
  second: number,
  currency: CurrencyCode = 'EUR'
): number {
  const result =
    toMinorCurrencyUnits(first, currency) -
    toMinorCurrencyUnits(second, currency);

  return fromMinorCurrencyUnits(result, currency);
}

/**
 * Multiplica un importe por una cantidad.
 */
export function multiplyCurrency(
  amount: number,
  quantity: number,
  currency: CurrencyCode = 'EUR'
): number {
  if (!Number.isFinite(quantity)) return 0;

  const result = toMinorCurrencyUnits(amount, currency) * quantity;

  return roundCurrency(
    result / Math.pow(10, getCurrencyDecimals(currency)),
    currency
  );
}

/**
 * Divide un importe entre una cantidad.
 */
export function divideCurrency(
  amount: number,
  divisor: number,
  currency: CurrencyCode = 'EUR'
): number | null {
  if (!Number.isFinite(divisor) || divisor === 0) {
    return null;
  }

  return roundCurrency(amount / divisor, currency);
}

/**
 * Calcula una diferencia monetaria.
 */
export function currencyDifference(
  first: number,
  second: number,
  currency: CurrencyCode = 'EUR'
): number {
  return subtractCurrency(first, second, currency);
}

/**
 * Calcula el total de una lista de importes.
 */
export function totalCurrency(
  amounts: number[],
  currency: CurrencyCode = 'EUR'
): number {
  const totalMinor = amounts.reduce(
    (total, amount) =>
      total + toMinorCurrencyUnits(amount, currency),
    0
  );

  return fromMinorCurrencyUnits(totalMinor, currency);
}

/* =========================================================
   7. DESCUENTOS Y RECARGOS
========================================================= */

/**
 * Calcula el importe de un descuento.
 */
export function currencyDiscount(
  amount: number,
  percentage: number,
  currency: CurrencyCode = 'EUR'
): number {
  return roundCurrency(
    amount * percentage / 100,
    currency
  );
}

/**
 * Aplica un descuento a un importe.
 */
export function applyCurrencyDiscount(
  amount: number,
  percentage: number,
  currency: CurrencyCode = 'EUR'
): number {
  return subtractCurrency(
    amount,
    currencyDiscount(amount, percentage, currency),
    currency
  );
}

/**
 * Aplica un recargo porcentual.
 */
export function applyCurrencySurcharge(
  amount: number,
  percentage: number,
  currency: CurrencyCode = 'EUR'
): number {
  return roundCurrency(
    amount * (1 + percentage / 100),
    currency
  );
}

/**
 * Calcula un importe antes del descuento.
 */
export function originalPriceFromDiscount(
  finalPrice: number,
  discountPercentage: number,
  currency: CurrencyCode = 'EUR'
): number | null {
  if (
    !Number.isFinite(discountPercentage) ||
    discountPercentage < 0 ||
    discountPercentage >= 100
  ) {
    return null;
  }

  return roundCurrency(
    finalPrice / (1 - discountPercentage / 100),
    currency
  );
}

/* =========================================================
   8. IMPUESTOS
========================================================= */

/**
 * Calcula el importe de un impuesto.
 */
export function currencyTax(
  amount: number,
  taxPercentage: number,
  currency: CurrencyCode = 'EUR'
): number {
  return roundCurrency(
    amount * taxPercentage / 100,
    currency
  );
}

/**
 * Añade un impuesto a una cantidad.
 */
export function addCurrencyTax(
  amount: number,
  taxPercentage: number,
  currency: CurrencyCode = 'EUR'
): number {
  return roundCurrency(
    amount + currencyTax(amount, taxPercentage, currency),
    currency
  );
}

/**
 * Extrae el impuesto incluido en un precio final.
 */
export function extractCurrencyTax(
  total: number,
  taxPercentage: number,
  currency: CurrencyCode = 'EUR'
): number | null {
  const divisor = 1 + taxPercentage / 100;

  if (divisor <= 0) return null;

  return roundCurrency(
    total - total / divisor,
    currency
  );
}

/**
 * Calcula la base imponible a partir de un total con impuestos.
 */
export function extractCurrencyBase(
  total: number,
  taxPercentage: number,
  currency: CurrencyCode = 'EUR'
): number | null {
  const divisor = 1 + taxPercentage / 100;

  if (divisor <= 0) return null;

  return roundCurrency(total / divisor, currency);
}

/**
 * Calcula el total con descuento e impuestos.
 *
 * Primero aplica el descuento y después el impuesto.
 */
export function calculateCurrencyTotal(
  base: number,
  discountPercentage: number,
  taxPercentage: number,
  currency: CurrencyCode = 'EUR'
): number {
  const discounted = applyCurrencyDiscount(
    base,
    discountPercentage,
    currency
  );

  return addCurrencyTax(
    discounted,
    taxPercentage,
    currency
  );
}

/* =========================================================
   9. MÁRGENES Y RENTABILIDAD
========================================================= */

/**
 * Calcula el beneficio.
 */
export function calculateProfit(
  cost: number,
  sellingPrice: number,
  currency: CurrencyCode = 'EUR'
): number {
  return subtractCurrency(
    sellingPrice,
    cost,
    currency
  );
}

/**
 * Calcula el margen comercial porcentual.
 */
export function calculateCurrencyMargin(
  cost: number,
  sellingPrice: number
): number | null {
  if (sellingPrice === 0) return null;

  return ((sellingPrice - cost) / sellingPrice) * 100;
}

/**
 * Calcula el recargo porcentual sobre coste.
 */
export function calculateCurrencyMarkup(
  cost: number,
  sellingPrice: number
): number | null {
  if (cost === 0) return null;

  return ((sellingPrice - cost) / cost) * 100;
}

/* =========================================================
   10. CONVERSIONES DE DIVISAS
========================================================= */

/**
 * Convierte un importe usando un tipo de cambio proporcionado.
 *
 * No consulta cotizaciones externas.
 * exchangeRate representa unidades de moneda destino
 * por cada unidad de moneda origen.
 */
export function convertCurrency(
  amount: number,
  exchangeRate: number,
  targetCurrency: CurrencyCode = 'EUR'
): number | null {
  if (
    !Number.isFinite(amount) ||
    !Number.isFinite(exchangeRate) ||
    exchangeRate <= 0
  ) {
    return null;
  }

  return roundCurrency(
    amount * exchangeRate,
    targetCurrency
  );
}

/**
 * Calcula el tipo de cambio inverso.
 */
export function invertExchangeRate(
  exchangeRate: number
): number | null {
  if (!Number.isFinite(exchangeRate) || exchangeRate <= 0) {
    return null;
  }

  return 1 / exchangeRate;
}

/**
 * Calcula la variación porcentual de un tipo de cambio.
 */
export function exchangeRateChange(
  oldRate: number,
  newRate: number
): number | null {
  if (oldRate === 0) return null;

  return ((newRate - oldRate) / oldRate) * 100;
}

/* =========================================================
   11. PARSEO DE IMPORTES
========================================================= */

/**
 * Parsea una cadena monetaria con formato español.
 *
 * Ejemplo: "1.234,56 €" -> 1234.56
 *
 * Admite símbolo o código de moneda opcional.
 */
export function parseCurrency(
  value: string
): number | null {
  let normalized = value
    .trim()
    .replace(/\s|\u00A0|\u202F/g, '');

  if (!normalized) return null;

  // Elimina códigos de moneda de tres letras.
  normalized = normalized.replace(/[A-Za-z]{3}/g, '');

  // Elimina símbolos monetarios Unicode.
  normalized = normalized.replace(/\p{Sc}/gu, '');

  // Admite formato español: 1.234,56 o 1234,56.
  const spanishPattern =
    /^-?(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d+)?$/;

  if (!spanishPattern.test(normalized)) {
    return null;
  }

  const result = Number(
    normalized.replace(/\./g, '').replace(',', '.')
  );

  return Number.isFinite(result) ? result : null;
}

/**
 * Convierte un importe en una cadena con formato localizable.
 */
export function currencyToString(
  amount: number,
  currency: CurrencyCode = 'EUR',
  locale = 'es-ES'
): string {
  return formatCurrency(amount, {
    currency,
    locale
  });
}

/* =========================================================
   12. COMPARACIÓN Y DISTRIBUCIÓN
========================================================= */

/**
 * Compara dos importes de la misma moneda.
 */
export function compareCurrency(
  first: number,
  second: number,
  currency: CurrencyCode = 'EUR'
): -1 | 0 | 1 {
  const firstMinor = toMinorCurrencyUnits(first, currency);
  const secondMinor = toMinorCurrencyUnits(second, currency);

  if (firstMinor < secondMinor) return -1;
  if (firstMinor > secondMinor) return 1;

  return 0;
}

/**
 * Distribuye un importe en partes iguales en unidades menores.
 *
 * Conserva el total incluso cuando no se puede repartir
 * exactamente entre todas las partes.
 */
export function splitCurrency(
  amount: number,
  parts: number,
  currency: CurrencyCode = 'EUR'
): number[] {
  if (!Number.isInteger(parts) || parts <= 0) {
    return [];
  }

  const totalMinor = toMinorCurrencyUnits(amount, currency);
  const base = Math.trunc(totalMinor / parts);
  const remainder = totalMinor - base * parts;

  return Array.from({ length: parts }, (_, index) =>
    fromMinorCurrencyUnits(
      base + (index < Math.abs(remainder)
        ? Math.sign(remainder)
        : 0),
      currency
    )
  );
}

/**
 * Calcula el porcentaje de participación de un importe
 * sobre el total.
 */
export function currencyShare(
  amount: number,
  total: number
): number | null {
  if (total === 0) return null;

  return (amount / total) * 100;
}
