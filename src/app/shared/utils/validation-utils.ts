/**
 * - Validaciones generales: texto, números, fechas y campos obligatorios.
- Datos personales: DNI, NIE y NIF.
- Datos fiscales: CIF y NIF de empresas.
- Datos bancarios: IBAN y BIC/SWIFT.
- Contacto: email y teléfono.
- Direcciones: códigos postales españoles.
- Documentos: matrículas, códigos y referencias.
- Validaciones de formularios: contraseñas, rangos y coincidencias.
 */

/**
 * VALIDATION UTILS
 * Biblioteca de validaciones generales y empresariales.
 *
 * Orientada especialmente a aplicaciones españolas.
 * No depende de Angular ni de librerías externas.
 */

/* =========================================================
   1. VALIDACIONES GENERALES
========================================================= */

/**
 * Comprueba si un valor está vacío.
 */
export function isRequired(value: unknown): boolean {
  if (value === null || value === undefined) {
    return false;
  }

  if (typeof value === 'string') {
    return value.trim().length > 0;
  }

  if (Array.isArray(value)) {
    return value.length > 0;
  }

  return true;
}

/**
 * Comprueba si un valor es una cadena.
 */
export function isValidString(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Comprueba si un valor es numérico.
 */
export function isValidNumber(value: unknown): boolean {
  return (
    typeof value === 'number' &&
    Number.isFinite(value)
  );
}

/**
 * Comprueba si un valor es un entero.
 */
export function isValidInteger(value: unknown): boolean {
  return typeof value === 'number' && Number.isInteger(value);
}

/**
 * Comprueba si un valor es un booleano.
 */
export function isValidBoolean(value: unknown): boolean {
  return typeof value === 'boolean';
}

/**
 * Comprueba si un valor es un array.
 */
export function isValidArray(value: unknown): boolean {
  return Array.isArray(value);
}

/**
 * Comprueba si un valor es un objeto.
 */
export function isValidObject(value: unknown): boolean {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  );
}

/**
 * Comprueba si un valor tiene una longitud mínima.
 */
export function hasMinLength(
  value: string,
  min: number
): boolean {
  return value.length >= min;
}

/**
 * Comprueba si un valor tiene una longitud máxima.
 */
export function hasMaxLength(
  value: string,
  max: number
): boolean {
  return value.length <= max;
}

/**
 * Comprueba si una longitud está dentro de un rango.
 */
export function hasLengthBetween(
  value: string,
  min: number,
  max: number
): boolean {
  return value.length >= min && value.length <= max;
}

/**
 * Comprueba si un número está dentro de un rango.
 */
export function isNumberBetween(
  value: number,
  min: number,
  max: number
): boolean {
  return (
    Number.isFinite(value) &&
    value >= min &&
    value <= max
  );
}

/**
 * Comprueba si un número es positivo.
 */
export function isPositiveNumber(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

/**
 * Comprueba si un número es negativo.
 */
export function isNegativeNumber(value: number): boolean {
  return Number.isFinite(value) && value < 0;
}

/**
 * Comprueba si un número es mayor o igual que cero.
 */
export function isNonNegativeNumber(value: number): boolean {
  return Number.isFinite(value) && value >= 0;
}

/* =========================================================
   2. EMAIL
========================================================= */

/**
 * Validación básica de email.
 *
 * No garantiza que el buzón exista.
 */
export function isValidEmail(email: string): boolean {
  if (typeof email !== 'string') return false;

  const value = email.trim();

  if (value.length > 254) return false;

  const pattern =
    /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;

  return pattern.test(value);
}

/**
 * Comprueba si un email pertenece a un dominio concreto.
 */
export function isEmailFromDomain(
  email: string,
  domain: string
): boolean {
  if (!isValidEmail(email) || !domain.trim()) {
    return false;
  }

  const emailDomain = email.trim().split('@').pop()?.toLowerCase();
  const expectedDomain = domain.trim().replace(/^@/, '').toLowerCase();

  return emailDomain === expectedDomain;
}

/* =========================================================
   3. TELÉFONOS
========================================================= */

/**
 * Comprueba un teléfono español.
 *
 * Admite prefijo +34 y formatos habituales.
 * No verifica que el número esté asignado.
 */
export function isValidSpanishPhone(phone: string): boolean {
  if (typeof phone !== 'string') return false;

  const normalized = phone.replace(/[\s().-]/g, '');

  return /^(?:\+34|0034)?[6789]\d{8}$/.test(normalized);
}

/**
 * Comprueba un teléfono internacional de forma sintáctica.
 *
 * Para validación internacional completa se recomienda
 * utilizar una biblioteca especializada.
 */
export function isValidInternationalPhone(
  phone: string
): boolean {
  if (typeof phone !== 'string') return false;

  const normalized = phone.replace(/[\s().-]/g, '');

  return /^\+[1-9]\d{7,14}$/.test(normalized);
}

/**
 * Comprueba si el teléfono parece móvil español.
 */
export function isValidSpanishMobile(phone: string): boolean {
  if (!isValidSpanishPhone(phone)) return false;

  const normalized = phone
    .replace(/[\s().-]/g, '')
    .replace(/^(?:\+34|0034)/, '');

  return /^[67]\d{8}$/.test(normalized);
}

/**
 * Comprueba si el teléfono parece fijo español.
 */
export function isValidSpanishLandline(phone: string): boolean {
  if (!isValidSpanishPhone(phone)) return false;

  const normalized = phone
    .replace(/[\s().-]/g, '')
    .replace(/^(?:\+34|0034)/, '');

  return /^[89]\d{8}$/.test(normalized);
}

/* =========================================================
   4. DNI Y NIF ESPAÑOL
========================================================= */

const DNI_LETTERS = 'TRWAGMYFPDXBNJZSQVHLCKE';

/**
 * Comprueba el DNI español.
 *
 * Ejemplo: 12345678Z
 */
export function isValidDNI(dni: string): boolean {
  if (typeof dni !== 'string') return false;

  const value = dni.trim().toUpperCase();

  const match = /^(\d{8})([A-Z])$/.exec(value);

  if (!match) return false;

  const number = Number(match[1]);
  const letter = match[2];

  return DNI_LETTERS[number % 23] === letter;
}

/**
 * Comprueba el NIE español.
 *
 * Prefijos admitidos:
 * X, Y, Z.
 */
export function isValidNIE(nie: string): boolean {
  if (typeof nie !== 'string') return false;

  const value = nie.trim().toUpperCase();

  const match = /^([XYZ])(\d{7})([A-Z])$/.exec(value);

  if (!match) return false;

  const prefixMap: Record<string, string> = {
    X: '0',
    Y: '1',
    Z: '2'
  };

  const number = Number(prefixMap[match[1]] + match[2]);
  const letter = match[3];

  return DNI_LETTERS[number % 23] === letter;
}

/**
 * Comprueba un NIF de persona física:
 * DNI o NIE.
 */
export function isValidPersonalNIF(nif: string): boolean {
  return isValidDNI(nif) || isValidNIE(nif);
}

/**
 * Alias para validar un DNI o NIE.
 */
export function isValidIdentityDocument(
  document: string
): boolean {
  return isValidPersonalNIF(document);
}

/* =========================================================
   5. CIF Y NIF DE EMPRESA
========================================================= */

/**
 * Comprueba el CIF/NIF de una entidad española.
 *
 * Valida estructura y dígito de control.
 * No comprueba existencia ni situación censal.
 */
export function isValidCompanyNIF(nif: string): boolean {
  if (typeof nif !== 'string') return false;

  const value = nif.trim().toUpperCase();

  const match = /^([ABCDEFGHJNPQRSUVW])(\d{7})([0-9A-J])$/.exec(value);

  if (!match) return false;

  const letter = match[1];
  const digits = match[2];
  const control = match[3];

  let evenSum = 0;
  let oddSum = 0;

  for (let i = 0; i < digits.length; i++) {
    const digit = Number(digits[i]);

    if (i % 2 === 0) {
      const doubled = digit * 2;
      oddSum += Math.floor(doubled / 10) + (doubled % 10);
    } else {
      evenSum += digit;
    }
  }

  const total = evenSum + oddSum;
  const controlDigit = (10 - (total % 10)) % 10;
  const controlLetter = 'JABCDEFGHI'[controlDigit];

  const numericControlRequired = 'ABEH';
  const letterControlRequired = 'KPQS';

  if (numericControlRequired.includes(letter)) {
    return control === String(controlDigit);
  }

  if (letterControlRequired.includes(letter)) {
    return control === controlLetter;
  }

  return (
    control === String(controlDigit) ||
    control === controlLetter
  );
}

/**
 * Comprueba un NIF español de persona o empresa.
 */
export function isValidSpanishNIF(nif: string): boolean {
  return (
    isValidPersonalNIF(nif) ||
    isValidCompanyNIF(nif)
  );
}

/* =========================================================
   6. IBAN
========================================================= */

/**
 * Valida un IBAN mediante el algoritmo MOD 97.
 *
 * Comprueba estructura, longitud y dígitos de control.
 * No comprueba que la cuenta bancaria esté activa.
 */
export function isValidIBAN(iban: string): boolean {
  if (typeof iban !== 'string') return false;

  const value = iban
    .replace(/\s/g, '')
    .toUpperCase();

  if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(value)) {
    return false;
  }

  const countryLengths: Record<string, number> = {
    AD: 24, AE: 23, AL: 28, AT: 20, AZ: 28,
    BA: 20, BE: 16, BG: 22, BH: 22, BR: 29,
    BY: 28, CH: 21, CR: 22, CY: 28, CZ: 24,
    DE: 22, DK: 18, DO: 28, EE: 20, EG: 29,
    ES: 24, FI: 18, FO: 18, FR: 27, GB: 22,
    GE: 22, GI: 23, GL: 18, GR: 27, GT: 28,
    HR: 21, HU: 28, IE: 22, IL: 23, IS: 26,
    IT: 27, JO: 30, KW: 30, KZ: 20, LB: 28,
    LC: 32, LI: 21, LT: 20, LU: 20, LV: 21,
    MC: 27, MD: 24, ME: 22, MK: 19, MR: 27,
    MT: 31, MU: 30, NL: 18, NO: 15, PK: 24,
    PL: 28, PS: 29, PT: 25, QA: 29, RO: 24,
    RS: 22, SA: 24, SC: 31, SE: 24, SI: 19,
    SK: 24, SM: 27, ST: 25, SV: 28, TL: 23,
    TN: 24, TR: 26, UA: 29, VA: 22, VG: 24,
    XK: 20
  };

  const country = value.slice(0, 2);

  if (countryLengths[country] !== value.length) {
    return false;
  }

  const rearranged = value.slice(4) + value.slice(0, 4);

  let remainder = 0;

  for (const character of rearranged) {
    const numeric = /[A-Z]/.test(character)
      ? character.charCodeAt(0) - 55
      : Number(character);

    const digits = String(numeric);

    for (const digit of digits) {
      remainder = (remainder * 10 + Number(digit)) % 97;
    }
  }

  return remainder === 1;
}

/**
 * Comprueba un IBAN español.
 */
export function isValidSpanishIBAN(iban: string): boolean {
  const normalized = iban.replace(/\s/g, '').toUpperCase();

  return normalized.startsWith('ES') && isValidIBAN(normalized);
}

/* =========================================================
   7. BIC / SWIFT
========================================================= */

/**
 * Comprueba la estructura de un BIC/SWIFT.
 *
 * No comprueba que el código esté asignado a una entidad.
 */
export function isValidBIC(bic: string): boolean {
  if (typeof bic !== 'string') return false;

  const value = bic.trim().toUpperCase();

  return /^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}(?:[A-Z0-9]{3})?$/.test(value);
}

/* =========================================================
   8. CÓDIGO POSTAL ESPAÑOL
========================================================= */

/**
 * Comprueba un código postal español.
 *
 * Valida su estructura de cinco dígitos.
 * No comprueba que corresponda a una dirección real.
 */
export function isValidSpanishPostalCode(
  postalCode: string
): boolean {
  if (typeof postalCode !== 'string') return false;

  const value = postalCode.trim();

  return /^\d{5}$/.test(value) &&
    Number(value.slice(0, 2)) >= 1 &&
    Number(value.slice(0, 2)) <= 52;
}

/* =========================================================
   9. FECHAS
========================================================= */

/**
 * Comprueba una fecha real en formato YYYY-MM-DD.
 */
export function isValidISODate(value: string): boolean {
  if (typeof value !== 'string') return false;

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

/**
 * Comprueba que una fecha no sea anterior a hoy.
 * La fecha se interpreta en la zona horaria local.
 */
export function isTodayOrFuture(value: Date): boolean {
  if (!(value instanceof Date) || !Number.isFinite(value.getTime())) {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const date = new Date(value);
  date.setHours(0, 0, 0, 0);

  return date >= today;
}

/**
 * Comprueba que una fecha no sea posterior a hoy.
 */
export function isTodayOrPast(value: Date): boolean {
  if (!(value instanceof Date) || !Number.isFinite(value.getTime())) {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const date = new Date(value);
  date.setHours(0, 0, 0, 0);

  return date <= today;
}

/* =========================================================
   10. CONTRASEÑAS
========================================================= */

export interface PasswordValidation {
  valid: boolean;
  minLength: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumber: boolean;
  hasSpecialCharacter: boolean;
}

/**
 * Comprueba la seguridad básica de una contraseña.
 */
export function validatePassword(
  password: string,
  minLength = 8
): PasswordValidation {
  const result = {
    minLength: password.length >= minLength,
    hasUppercase: /[A-Z]/.test(password),
    hasLowercase: /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecialCharacter: /[^A-Za-z0-9]/.test(password)
  };

  return {
    ...result,
    valid: Object.values(result).every(Boolean)
  };
}

/**
 * Comprueba si dos contraseñas coinciden.
 */
export function passwordsMatch(
  password: string,
  confirmation: string
): boolean {
  return password === confirmation;
}

/* =========================================================
   11. URL Y WEB
========================================================= */

/**
 * Comprueba si una URL tiene formato válido.
 */
export function isValidURL(value: string): boolean {
  if (typeof value !== 'string') return false;

  try {
    const url = new URL(value);

    return (
      url.protocol === 'http:' ||
      url.protocol === 'https:'
    );
  } catch {
    return false;
  }
}

/**
 * Comprueba si un dominio tiene una estructura válida.
 */
export function isValidDomain(domain: string): boolean {
  if (typeof domain !== 'string') return false;

  const value = domain.trim().toLowerCase();

  if (value.length > 253) return false;

  return /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(value);
}

/* =========================================================
   12. MATRÍCULAS ESPAÑOLAS
========================================================= */

/**
 * Comprueba matrículas españolas del formato actual:
 * 0000 BBB
 *
 * Excluye las vocales y algunas consonantes no permitidas.
 */
export function isValidSpanishLicensePlate(
  plate: string
): boolean {
  if (typeof plate !== 'string') return false;

  const normalized = plate
    .replace(/[\s-]/g, '')
    .toUpperCase();

  return /^\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}$/.test(normalized);
}

/* =========================================================
   13. VALIDACIONES PERSONALIZADAS
========================================================= */

/**
 * Comprueba si una cadena contiene solamente letras.
 */
export function isAlphabetic(value: string): boolean {
  return /^\p{L}+$/u.test(value);
}

/**
 * Comprueba si una cadena contiene letras y espacios.
 */
export function isAlphabeticWithSpaces(
  value: string
): boolean {
  return /^[\p{L}\s]+$/u.test(value);
}

/**
 * Comprueba si una cadena es alfanumérica.
 */
export function isAlphanumeric(value: string): boolean {
  return /^[a-zA-Z0-9]+$/.test(value);
}

/**
 * Comprueba si una cadena contiene únicamente números.
 */
export function isNumericString(value: string): boolean {
  return /^\d+$/.test(value);
}

/**
 * Comprueba si una cadena tiene un formato hexadecimal.
 */
export function isHexadecimal(value: string): boolean {
  return /^(?:0x)?[0-9a-f]+$/i.test(value);
}

/**
 * Comprueba si una cadena coincide con una expresión regular.
 */
export function matchesPattern(
  value: string,
  pattern: RegExp
): boolean {
  // Evita resultados inconsistentes con expresiones globales
  // o sticky, cuyo lastIndex puede cambiar.
  const flags = pattern.flags.replace(/[gy]/g, '');
  const safePattern = new RegExp(pattern.source, flags);

  return safePattern.test(value);
}

/* =========================================================
   14. VALIDACIÓN DE OBJETOS
========================================================= */

/**
 * Comprueba que un objeto contiene las propiedades indicadas.
 */
export function hasRequiredProperties(
  value: Record<string, unknown>,
  properties: string[]
): boolean {
  return properties.every(property =>
    Object.prototype.hasOwnProperty.call(value, property) &&
    isRequired(value[property])
  );
}

/**
 * Comprueba si un objeto cumple todas las validaciones.
 */
export function validateObject(
  value: Record<string, unknown>,
  validators: Record<string, (value: unknown) => boolean>
): boolean {
  return Object.entries(validators).every(
    ([property, validator]) => validator(value[property])
  );
}
