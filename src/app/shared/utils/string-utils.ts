/**
 * Incluiremos:
- Normalización y limpieza de cadenas.
- Mayúsculas, minúsculas y capitalización.
- Búsquedas y comparaciones de texto.
- Eliminación de acentos y caracteres especiales.
- Formateo de nombres y apellidos.
- Truncamiento y abreviaturas.
- Generación de slugs e identificadores.
- Validación de cadenas.
- Conversión entre distintos formatos.
- Tratamiento de plantillas de texto.
- Utilidades para búsquedas y filtros.
 */


/**
 * STRING UTILS
 * Utilidades generales para trabajar con cadenas de texto.
 *
 * No depende de Angular ni de librerías externas.
 */

/* =========================================================
   1. VALIDACIÓN Y COMPROBACIÓN
========================================================= */

/**
 * Comprueba si un valor es una cadena.
 */
export function isString(value: unknown): value is string {
  return typeof value === 'string';
}

/**
 * Comprueba si una cadena está vacía o solo contiene espacios.
 */
export function isEmpty(value: unknown): boolean {
  return (
    value === null ||
    value === undefined ||
    (typeof value === 'string' && value.trim().length === 0)
  );
}

/**
 * Comprueba si una cadena contiene texto.
 */
export function isNotEmpty(value: unknown): boolean {
  return !isEmpty(value);
}

/**
 * Comprueba si una cadena contiene únicamente letras.
 * Admite caracteres Unicode, incluidos acentos.
 */
export function isAlphabetic(value: string): boolean {
  return /^\p{L}+$/u.test(value);
}

/**
 * Comprueba si contiene únicamente letras y espacios.
 */
export function isAlphabeticWithSpaces(value: string): boolean {
  return /^[\p{L}\s]+$/u.test(value);
}

/**
 * Comprueba si contiene únicamente números.
 */
export function isNumeric(value: string): boolean {
  return /^\d+$/.test(value);
}

/**
 * Comprueba si contiene únicamente caracteres alfanuméricos.
 */
export function isAlphanumeric(value: string): boolean {
  return /^[\p{L}\p{N}]+$/u.test(value);
}

/**
 * Comprueba si una cadena tiene una longitud determinada.
 */
export function hasLength(
  value: string,
  min: number,
  max?: number
): boolean {
  if (typeof value !== 'string' || value.length < min) {
    return false;
  }

  return max === undefined || value.length <= max;
}

/**
 * Comprueba si una cadena contiene un fragmento de texto.
 * La comparación no distingue mayúsculas/minúsculas.
 */
export function contains(
  value: string,
  search: string,
  ignoreCase = true
): boolean {
  if (ignoreCase) {
    return value.toLocaleLowerCase().includes(
      search.toLocaleLowerCase()
    );
  }

  return value.includes(search);
}

/**
 * Comprueba si una cadena comienza por un texto.
 */
export function startsWith(
  value: string,
  search: string,
  ignoreCase = true
): boolean {
  const source = ignoreCase ? value.toLowerCase() : value;
  const target = ignoreCase ? search.toLowerCase() : search;

  return source.startsWith(target);
}

/**
 * Comprueba si una cadena termina por un texto.
 */
export function endsWith(
  value: string,
  search: string,
  ignoreCase = true
): boolean {
  const source = ignoreCase ? value.toLowerCase() : value;
  const target = ignoreCase ? search.toLowerCase() : search;

  return source.endsWith(target);
}

/* =========================================================
   2. LIMPIEZA Y NORMALIZACIÓN
========================================================= */

/**
 * Elimina espacios al principio y al final.
 */
export function trim(value: string): string {
  return value.trim();
}

/**
 * Elimina todos los espacios de una cadena.
 */
export function removeSpaces(value: string): string {
  return value.replace(/\s+/g, '');
}

/**
 * Sustituye varios espacios consecutivos por uno.
 */
export function normalizeSpaces(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}

/**
 * Elimina saltos de línea.
 */
export function removeLineBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ');
}

/**
 * Elimina espacios, tabulaciones y saltos de línea repetidos.
 */
export function cleanWhitespace(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

/**
 * Elimina los acentos y diacríticos.
 *
 * Ejemplo: "Información" -> "Informacion"
 */
export function removeAccents(value: string): string {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

/**
 * Normaliza texto para búsquedas.
 * Elimina acentos, espacios repetidos y diferencias de mayúsculas.
 */
export function normalizeForSearch(value: string): string {
  return removeAccents(
    cleanWhitespace(value)
  ).toLocaleLowerCase('es-ES');
}

/**
 * Elimina caracteres especiales.
 * Conserva letras Unicode, números y espacios.
 */
export function removeSpecialCharacters(value: string): string {
  return value.replace(/[^\p{L}\p{N}\s]/gu, '');
}

/**
 * Conserva únicamente letras y números.
 */
export function keepAlphanumeric(value: string): string {
  return value.replace(/[^\p{L}\p{N}]/gu, '');
}

/**
 * Elimina caracteres de control.
 */
export function removeControlCharacters(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F-\u009F]/g, '');
}

/**
 * Elimina etiquetas HTML de una cadena.
 * No sustituye a un sanitizador HTML de seguridad.
 */
export function stripHtmlTags(value: string): string {
  return value.replace(/<[^>]*>/g, '');
}

/* =========================================================
   3. MAYÚSCULAS, MINÚSCULAS Y CAPITALIZACIÓN
========================================================= */

/**
 * Convierte una cadena a mayúsculas.
 */
export function toUpperCase(value: string): string {
  return value.toLocaleUpperCase('es-ES');
}

/**
 * Convierte una cadena a minúsculas.
 */
export function toLowerCase(value: string): string {
  return value.toLocaleLowerCase('es-ES');
}

/**
 * Capitaliza la primera letra de una cadena.
 */
export function capitalize(value: string): string {
  const text = value.trim();

  if (!text) return '';

  return text.charAt(0).toLocaleUpperCase('es-ES') +
    text.slice(1);
}

/**
 * Convierte cada palabra a formato capitalizado.
 */
export function capitalizeWords(value: string): string {
  return normalizeSpaces(value)
    .toLocaleLowerCase('es-ES')
    .replace(/(^|[\s'-])(\p{L})/gu, (_, separator, letter) =>
      separator + letter.toLocaleUpperCase('es-ES')
    );
}

/**
 * Convierte un texto a formato título.
 * Respeta determinadas preposiciones y artículos.
 */
export function toTitleCase(
  value: string,
  lowercaseWords: string[] = [
    'de', 'del', 'la', 'las', 'los',
    'el', 'y', 'e', 'en', 'por', 'para'
  ]
): string {
  const normalized = normalizeSpaces(value);

  if (!normalized) return '';

  const excluded = new Set(
    lowercaseWords.map(word => word.toLowerCase())
  );

  return normalized
    .toLocaleLowerCase('es-ES')
    .split(' ')
    .map((word, index) => {
      if (index > 0 && excluded.has(word)) {
        return word;
      }

      return capitalize(word);
    })
    .join(' ');
}

/**
 * Convierte un texto a formato de nombre propio.
 * Ejemplo: "juan pérez garcía" -> "Juan Pérez García".
 */
export function formatPersonName(value: string): string {
  return normalizeSpaces(value)
    .toLocaleLowerCase('es-ES')
    .split(' ')
    .map(capitalize)
    .join(' ');
}

/* =========================================================
   4. TRUNCAMIENTO Y ABREVIATURAS
========================================================= */

/**
 * Limita la longitud de una cadena.
 */
export function truncate(
  value: string,
  maxLength: number,
  suffix = '...'
): string {
  if (maxLength < 0) return '';

  if (value.length <= maxLength) return value;

  if (maxLength <= suffix.length) {
    return suffix.slice(0, maxLength);
  }

  return value.slice(0, maxLength - suffix.length) + suffix;
}

/**
 * Trunca una cadena sin cortar una palabra.
 */
export function truncateWords(
  value: string,
  maxLength: number,
  suffix = '...'
): string {
  if (value.length <= maxLength) return value;

  const limit = Math.max(0, maxLength - suffix.length);
  const text = value.slice(0, limit);
  const lastSpace = text.lastIndexOf(' ');

  return (lastSpace > 0 ? text.slice(0, lastSpace) : text) + suffix;
}

/**
 * Devuelve las iniciales de un nombre.
 */
export function getInitials(
  value: string,
  maxInitials = 2
): string {
  return normalizeSpaces(value)
    .split(' ')
    .filter(Boolean)
    .slice(0, maxInitials)
    .map(word => Array.from(word)[0].toLocaleUpperCase('es-ES'))
    .join('');
}

/**
 * Abrevia un nombre completo.
 * Ejemplo: "Juan Pérez García" -> "Juan P. G."
 */
export function abbreviateName(value: string): string {
  const words = normalizeSpaces(value).split(' ').filter(Boolean);

  if (words.length <= 1) return value;

  return [
    words[0],
    ...words.slice(1).map(word => `${Array.from(word)[0]}.`)
  ].join(' ');
}

/**
 * Devuelve las primeras N palabras.
 */
export function firstWords(value: string, count: number): string {
  if (count <= 0) return '';

  return normalizeSpaces(value)
    .split(' ')
    .slice(0, count)
    .join(' ');
}

/* =========================================================
   5. BÚSQUEDAS Y COMPARACIONES
========================================================= */

/**
 * Compara dos cadenas ignorando mayúsculas y acentos.
 */
export function equalsIgnoreCase(
  first: string,
  second: string
): boolean {
  return normalizeForSearch(first) === normalizeForSearch(second);
}

/**
 * Busca una cadena dentro de otra ignorando acentos.
 */
export function searchText(
  value: string,
  search: string
): boolean {
  return normalizeForSearch(value)
    .includes(normalizeForSearch(search));
}

/**
 * Busca un término en varias cadenas.
 */
export function searchInFields(
  search: string,
  ...fields: (string | null | undefined)[]
): boolean {
  const normalizedSearch = normalizeForSearch(search);

  if (!normalizedSearch) return true;

  return fields.some(field =>
    typeof field === 'string' &&
    normalizeForSearch(field).includes(normalizedSearch)
  );
}

/**
 * Ordena cadenas alfabéticamente según un idioma.
 */
export function sortStrings(
  values: string[],
  locale = 'es',
  descending = false
): string[] {
  const collator = new Intl.Collator(locale, {
    sensitivity: 'base',
    numeric: true
  });

  return [...values].sort((a, b) =>
    descending
      ? collator.compare(b, a)
      : collator.compare(a, b)
  );
}

/**
 * Devuelve coincidencias de una lista de cadenas.
 */
export function filterStrings(
  values: string[],
  search: string
): string[] {
  if (!search.trim()) return [...values];

  return values.filter(value => searchText(value, search));
}

/* =========================================================
   6. CONVERSIONES DE FORMATO
========================================================= */

/**
 * Convierte una cadena a formato kebab-case.
 * Ejemplo: "Nombre del Cliente" -> "nombre-del-cliente".
 */
export function toKebabCase(value: string): string {
  return removeAccents(value)
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Convierte una cadena a formato snake_case.
 */
export function toSnakeCase(value: string): string {
  return toKebabCase(value).replace(/-/g, '_');
}

/**
 * Convierte una cadena a camelCase.
 */
export function toCamelCase(value: string): string {
  return removeAccents(value)
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .replace(/[^a-z0-9]+(.)/g, (_, char: string) => char.toUpperCase());
}

/**
 * Convierte una cadena a PascalCase.
 */
export function toPascalCase(value: string): string {
  const camel = toCamelCase(value);

  return capitalize(camel);
}

/**
 * Convierte un texto a slug para URLs.
 */
export function slugify(value: string): string {
  return toKebabCase(value);
}

/**
 * Convierte camelCase a texto legible.
 */
export function camelCaseToText(value: string): string {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/^./, char => char.toUpperCase());
}

/**
 * Convierte snake_case a texto legible.
 */
export function snakeCaseToText(value: string): string {
  return capitalize(value.replace(/_/g, ' '));
}

/**
 * Convierte kebab-case a texto legible.
 */
export function kebabCaseToText(value: string): string {
  return capitalize(value.replace(/-/g, ' '));
}

/* =========================================================
   7. GENERACIÓN DE IDENTIFICADORES
========================================================= */

/**
 * Genera un identificador aleatorio hexadecimal.
 * No debe utilizarse como token de seguridad.
 */
export function randomId(length = 12): string {
  const chars = '0123456789abcdef';

  return Array.from(
    { length: Math.max(1, length) },
    () => chars[Math.floor(Math.random() * chars.length)]
  ).join('');
}

/**
 * Genera un UUID v4 mediante la API criptográfica del navegador.
 */
export function generateUUID(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  throw new Error('La generación de UUID no está disponible.');
}

/**
 * Genera un slug único añadiendo un sufijo.
 */
export function generateUniqueSlug(value: string): string {
  return `${slugify(value)}-${randomId(6)}`;
}

/* =========================================================
   8. SEPARACIÓN Y UNIÓN
========================================================= */

/**
 * Divide una cadena en elementos.
 */
export function split(
  value: string,
  separator = ','
): string[] {
  return value
    .split(separator)
    .map(item => item.trim())
    .filter(Boolean);
}

/**
 * Une cadenas ignorando valores vacíos.
 */
export function join(
  values: (string | null | undefined)[],
  separator = ' '
): string {
  return values
    .filter((value): value is string =>
      typeof value === 'string' && value.trim().length > 0
    )
    .map(value => value.trim())
    .join(separator);
}

/**
 * Elimina duplicados de una lista de cadenas.
 */
export function uniqueStrings(values: string[]): string[] {
  return [...new Set(values)];
}

/**
 * Elimina duplicados ignorando mayúsculas y acentos.
 * Conserva la primera aparición original.
 */
export function uniqueStringsNormalized(values: string[]): string[] {
  const seen = new Set<string>();

  return values.filter(value => {
    const normalized = normalizeForSearch(value);

    if (seen.has(normalized)) return false;

    seen.add(normalized);

    return true;
  });
}

/* =========================================================
   9. FORMATEO DE DATOS HABITUALES
========================================================= */

/**
 * Formatea un nombre completo.
 */
export function formatFullName(
  firstName: string,
  lastName?: string,
  secondLastName?: string
): string {
  return join(
    [
      formatPersonName(firstName),
      lastName ? formatPersonName(lastName) : '',
      secondLastName ? formatPersonName(secondLastName) : ''
    ],
    ' '
  );
}

/**
 * Formatea un teléfono para mostrarlo.
 * No valida que el número sea real.
 */
export function formatPhone(
  value: string,
  groupSize = 3
): string {
  const digits = value.replace(/\D/g, '');

  if (!digits) return '';

  const groups: string[] = [];

  for (let i = 0; i < digits.length; i += groupSize) {
    groups.push(digits.slice(i, i + groupSize));
  }

  return groups.join(' ');
}

/**
 * Enmascara una cadena mostrando los últimos caracteres.
 * Útil para identificadores visuales, no para proteger secretos.
 */
export function maskString(
  value: string,
  visibleChars = 4,
  mask = '*'
): string {
  const chars = Array.from(value);

  if (visibleChars >= chars.length) return value;

  const hiddenLength = Math.max(0, chars.length - visibleChars);

  return mask.repeat(hiddenLength) +
    chars.slice(-visibleChars).join('');
}

/**
 * Enmascara un correo electrónico.
 * Es una utilidad visual, no una medida de seguridad.
 */
export function maskEmail(email: string): string {
  const [user, domain] = email.split('@');

  if (!user || !domain) return email;

  return `${maskString(user, 2)}@${domain}`;
}

/**
 * Convierte un valor a cadena de forma segura.
 */
export function toSafeString(
  value: unknown,
  fallback = ''
): string {
  if (value === null || value === undefined) {
    return fallback;
  }

  if (typeof value === 'string') {
    return value;
  }

  if (
    typeof value === 'number' ||
    typeof value === 'boolean' ||
    typeof value === 'bigint'
  ) {
    return String(value);
  }

  return fallback;
}

/* =========================================================
   10. PLANTILLAS DE TEXTO
========================================================= */

/**
 * Sustituye variables de una plantilla.
 *
 * Ejemplo:
 * template("Hola {{name}}", { name: "Juan" })
 */
export function template(
  value: string,
  variables: Record<string, string | number>
): string {
  return value.replace(
    /\{\{\s*([\w.-]+)\s*\}\}/g,
    (match, key: string) =>
      Object.prototype.hasOwnProperty.call(variables, key)
        ? String(variables[key])
        : match
  );
}

/**
 * Cuenta palabras de una cadena.
 */
export function countWords(value: string): number {
  const text = cleanWhitespace(value);

  return text ? text.split(' ').length : 0;
}

/**
 * Cuenta caracteres Unicode.
 */
export function countCharacters(value: string): number {
  return Array.from(value).length;
}

/**
 * Devuelve una cadena invertida respetando puntos de código Unicode.
 */
export function reverse(value: string): string {
  return Array.from(value).reverse().join('');
}

/**
 * Comprueba si una cadena es un palíndromo.
 */
export function isPalindrome(value: string): boolean {
  const normalized = normalizeForSearch(value)
    .replace(/[^\p{L}\p{N}]/gu, '');

  return normalized === reverse(normalized);
}
