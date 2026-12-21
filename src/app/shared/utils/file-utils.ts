
/**
 * FILE UTILS
 * Utilidades generales para trabajar con archivos.
 *
 * No depende de Angular ni de librerías externas.
 */

/* =========================================================
   1. TIPOS Y CONFIGURACIÓN
========================================================= */

export type FileCategory =
  | 'image'
  | 'document'
  | 'spreadsheet'
  | 'presentation'
  | 'archive'
  | 'audio'
  | 'video'
  | 'other';

export interface FileValidationOptions {
  maxSize?: number;
  allowedExtensions?: string[];
  allowedMimeTypes?: string[];
}

export interface FileValidationResult {
  valid: boolean;
  errors: string[];
}

export interface FileInfo {
  name: string;
  extension: string;
  mimeType: string;
  size: number;
  sizeFormatted: string;
  category: FileCategory;
  lastModified: number;
}

export const FILE_EXTENSIONS = {
  images: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp', 'ico'],
  documents: ['pdf', 'doc', 'docx', 'odt', 'rtf', 'txt'],
  spreadsheets: ['xls', 'xlsx', 'csv', 'ods'],
  presentations: ['ppt', 'pptx', 'odp'],
  archives: ['zip', 'rar', '7z', 'tar', 'gz'],
  audio: ['mp3', 'wav', 'ogg', 'aac', 'flac'],
  video: ['mp4', 'webm', 'avi', 'mov', 'mkv']
} as const;

export const FILE_MIME_TYPES: Record<string, string[]> = {
  pdf: ['application/pdf'],
  doc: ['application/msword'],
  docx: [
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ],
  xls: ['application/vnd.ms-excel'],
  xlsx: [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ],
  csv: ['text/csv', 'application/csv', 'text/plain'],
  png: ['image/png'],
  jpg: ['image/jpeg'],
  jpeg: ['image/jpeg'],
  gif: ['image/gif'],
  webp: ['image/webp'],
  svg: ['image/svg+xml'],
  txt: ['text/plain'],
  zip: ['application/zip', 'application/x-zip-compressed']
};

/* =========================================================
   2. INFORMACIÓN DEL ARCHIVO
========================================================= */

/**
 * Obtiene la extensión de un archivo.
 *
 * Ejemplo: informe.pdf -> pdf
 */
export function getFileExtension(fileName: string): string {
  if (typeof fileName !== 'string') return '';

  const name = fileName.split(/[\\/]/).pop() ?? '';
  const index = name.lastIndexOf('.');

  if (index <= 0 || index === name.length - 1) {
    return '';
  }

  return name.slice(index + 1).toLowerCase();
}

/**
 * Obtiene el nombre sin extensión.
 */
export function getFileNameWithoutExtension(
  fileName: string
): string {
  if (typeof fileName !== 'string') return '';

  const name = fileName.split(/[\\/]/).pop() ?? '';
  const index = name.lastIndexOf('.');

  return index > 0 ? name.slice(0, index) : name;
}

/**
 * Obtiene el nombre del archivo.
 */
export function getFileName(file: File): string {
  return file.name;
}

/**
 * Obtiene el tamaño de un archivo en bytes.
 */
export function getFileSize(file: File): number {
  return file.size;
}

/**
 * Obtiene el MIME type.
 */
export function getFileMimeType(file: File): string {
  return file.type;
}

/**
 * Obtiene la última modificación.
 */
export function getFileLastModified(file: File): Date {
  return new Date(file.lastModified);
}

/**
 * Obtiene información general del archivo.
 */
export function getFileInfo(file: File): FileInfo {
  const extension = getFileExtension(file.name);

  return {
    name: file.name,
    extension,
    mimeType: file.type,
    size: file.size,
    sizeFormatted: formatFileSize(file.size),
    category: getFileCategory(file),
    lastModified: file.lastModified
  };
}

/* =========================================================
   3. TAMAÑOS Y FORMATEO
========================================================= */

/**
 * Formatea bytes.
 *
 * Ejemplo:
 * 1024 -> 1 KB
 * 1048576 -> 1 MB
 */
export function formatFileSize(
  bytes: number,
  decimals = 2
): string {
  if (!Number.isFinite(bytes) || bytes < 0) {
    return '0 Bytes';
  }

  if (bytes === 0) return '0 Bytes';

  const units = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB'];

  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  );

  const size = bytes / Math.pow(1024, index);

  return `${Number(size.toFixed(decimals))} ${units[index]}`;
}

/**
 * Convierte KB a bytes.
 */
export function kbToBytes(kb: number): number {
  return kb * 1024;
}

/**
 * Convierte MB a bytes.
 */
export function mbToBytes(mb: number): number {
  return mb * 1024 * 1024;
}

/**
 * Convierte GB a bytes.
 */
export function gbToBytes(gb: number): number {
  return gb * 1024 * 1024 * 1024;
}

/**
 * Comprueba si un archivo supera un tamaño máximo.
 */
export function isFileSizeValid(
  file: File,
  maxSize: number
): boolean {
  return file.size <= maxSize;
}

/* =========================================================
   4. VALIDACIÓN DE EXTENSIONES Y MIME
========================================================= */

/**
 * Comprueba si una extensión está permitida.
 */
export function hasAllowedExtension(
  file: File,
  allowedExtensions: string[]
): boolean {
  const extension = getFileExtension(file.name);

  const normalized = allowedExtensions.map(value =>
    value.replace(/^\./, '').toLowerCase()
  );

  return normalized.includes(extension);
}

/**
 * Comprueba si un MIME type está permitido.
 */
export function hasAllowedMimeType(
  file: File,
  allowedMimeTypes: string[]
): boolean {
  return allowedMimeTypes.includes(file.type);
}

/**
 * Comprueba si un archivo es una imagen por extensión.
 */
export function isImageFile(file: File): boolean {
  return hasAllowedExtension(
    file,
    [...FILE_EXTENSIONS.images]
  );
}

/**
 * Comprueba si es un PDF.
 */
export function isPDFFile(file: File): boolean {
  return getFileExtension(file.name) === 'pdf';
}

/**
 * Comprueba si es un documento de Word.
 */
export function isWordFile(file: File): boolean {
  return hasAllowedExtension(file, ['doc', 'docx']);
}

/**
 * Comprueba si es una hoja de cálculo.
 */
export function isSpreadsheetFile(file: File): boolean {
  return hasAllowedExtension(
    file,
    [...FILE_EXTENSIONS.spreadsheets]
  );
}

/**
 * Comprueba si es un archivo comprimido.
 */
export function isArchiveFile(file: File): boolean {
  return hasAllowedExtension(
    file,
    [...FILE_EXTENSIONS.archives]
  );
}

/**
 * Determina la categoría de un archivo por extensión.
 */
export function getFileCategory(file: File): FileCategory {
  const extension = getFileExtension(file.name);

  if ((FILE_EXTENSIONS.images as readonly string[]).includes(extension)) {
    return 'image';
  }

  if ((FILE_EXTENSIONS.documents as readonly string[]).includes(extension)) {
    return 'document';
  }

  if ((FILE_EXTENSIONS.spreadsheets as readonly string[]).includes(extension)) {
    return 'spreadsheet';
  }

  if ((FILE_EXTENSIONS.presentations as readonly string[]).includes(extension)) {
    return 'presentation';
  }

  if ((FILE_EXTENSIONS.archives as readonly string[]).includes(extension)) {
    return 'archive';
  }

  if ((FILE_EXTENSIONS.audio as readonly string[]).includes(extension)) {
    return 'audio';
  }

  if ((FILE_EXTENSIONS.video as readonly string[]).includes(extension)) {
    return 'video';
  }

  return 'other';
}

/* =========================================================
   5. VALIDACIÓN COMPLETA
========================================================= */

/**
 * Valida un archivo según las opciones indicadas.
 */
export function validateFile(
  file: File,
  options: FileValidationOptions = {}
): FileValidationResult {
  const errors: string[] = [];

  if (!(file instanceof File)) {
    return {
      valid: false,
      errors: ['El archivo no es válido.']
    };
  }

  if (options.maxSize !== undefined && file.size > options.maxSize) {
    errors.push(
      `El archivo supera el tamaño máximo de ${formatFileSize(options.maxSize)}.`
    );
  }

  if (
    options.allowedExtensions &&
    !hasAllowedExtension(file, options.allowedExtensions)
  ) {
    errors.push('La extensión del archivo no está permitida.');
  }

  if (
    options.allowedMimeTypes &&
    !hasAllowedMimeType(file, options.allowedMimeTypes)
  ) {
    errors.push('El tipo de archivo no está permitido.');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Valida una lista de archivos.
 */
export function validateFiles(
  files: File[],
  options: FileValidationOptions = {}
): FileValidationResult {
  const errors: string[] = [];

  files.forEach((file, index) => {
    const result = validateFile(file, options);

    result.errors.forEach(error => {
      errors.push(`Archivo ${index + 1}: ${error}`);
    });
  });

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Comprueba si la cantidad de archivos está dentro del límite.
 */
export function isFileCountValid(
  files: File[],
  maxFiles: number
): boolean {
  return files.length <= maxFiles;
}

/* =========================================================
   6. NOMBRES DE ARCHIVOS
========================================================= */

/**
 * Limpia un nombre de archivo.
 * Elimina caracteres problemáticos.
 */
export function sanitizeFileName(fileName: string): string {
  return fileName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, '')
    .replace(/\s+/g, '_')
    .replace(/_+/g, '_')
    .trim()
    .replace(/^\.+/, '');
}

/**
 * Genera un nombre único para un archivo.
 */
export function generateUniqueFileName(
  fileName: string
): string {
  const extension = getFileExtension(fileName);
  const name = getFileNameWithoutExtension(fileName);
  const uniqueId = crypto.randomUUID();

  return extension
    ? `${sanitizeFileName(name)}_${uniqueId}.${extension}`
    : `${sanitizeFileName(name)}_${uniqueId}`;
}

/**
 * Añade una fecha al nombre.
 */
export function addDateToFileName(
  fileName: string,
  date = new Date()
): string {
  const extension = getFileExtension(fileName);
  const name = getFileNameWithoutExtension(fileName);

  const dateString = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')
  ].join('-');

  const result = `${sanitizeFileName(name)}_${dateString}`;

  return extension ? `${result}.${extension}` : result;
}

/* =========================================================
   7. LECTURA DE ARCHIVOS
========================================================= */

/**
 * Lee un archivo como texto.
 */
export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(reader.error);

    reader.readAsText(file);
  });
}

/**
 * Lee un archivo como Data URL.
 */
export function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(reader.error);

    reader.readAsDataURL(file);
  });
}

/**
 * Lee un archivo como ArrayBuffer.
 */
export function readFileAsArrayBuffer(
  file: File
): Promise<ArrayBuffer> {
  return file.arrayBuffer();
}

/* =========================================================
   8. CONVERSIÓN DE ARCHIVOS
========================================================= */

/**
 * Convierte un Blob en File.
 */
export function blobToFile(
  blob: Blob,
  fileName: string
): File {
  return new File([blob], fileName, {
    type: blob.type,
    lastModified: Date.now()
  });
}

/**
 * Convierte un Data URL en Blob.
 */
export function dataURLToBlob(dataURL: string): Blob {
  const parts = dataURL.split(',');

  if (parts.length !== 2) {
    throw new Error('Data URL no válido.');
  }

  const mimeMatch = /^data:([^;,]+)?(?:;base64)?$/i.exec(parts[0]);

  if (!mimeMatch) {
    throw new Error('Tipo de Data URL no válido.');
  }

  const mimeType = mimeMatch[1] || 'application/octet-stream';
  const isBase64 = /;base64/i.test(parts[0]);

  if (!isBase64) {
    return new Blob(
      [decodeURIComponent(parts[1])],
      { type: mimeType }
    );
  }

  const binary = atob(parts[1]);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return new Blob([bytes], { type: mimeType });
}

/* =========================================================
   9. DESCARGAS
========================================================= */

/**
 * Descarga un Blob como archivo.
 */
export function downloadBlob(
  blob: Blob,
  fileName: string
): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');

  anchor.href = url;
  anchor.download = fileName;
  anchor.style.display = 'none';

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  // Da tiempo al navegador para iniciar la descarga.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Descarga contenido de texto.
 */
export function downloadText(
  content: string,
  fileName: string,
  mimeType = 'text/plain;charset=utf-8'
): void {
  const blob = new Blob([content], {
    type: mimeType
  });

  downloadBlob(blob, fileName);
}

/**
 * Descarga contenido JSON.
 */
export function downloadJSON(
  data: unknown,
  fileName = 'data.json'
): void {
  const content = JSON.stringify(data, null, 2);

  downloadText(
    content,
    fileName,
    'application/json;charset=utf-8'
  );
}

/**
 * Descarga un CSV.
 */
export function downloadCSV(
  content: string,
  fileName = 'data.csv'
): void {
  downloadText(
    '\uFEFF' + content,
    fileName,
    'text/csv;charset=utf-8'
  );
}

/* =========================================================
   10. URLS Y VISTAS PREVIAS
========================================================= */

/**
 * Crea una URL temporal para un Blob.
 *
 * Recuerda revocarla cuando deje de utilizarse.
 */
export function createObjectURL(blob: Blob): string {
  return URL.createObjectURL(blob);
}

/**
 * Libera una URL temporal.
 */
export function revokeObjectURL(url: string): void {
  URL.revokeObjectURL(url);
}

/**
 * Crea una vista previa de una imagen.
 */
export function createImagePreview(file: File): string {
  return createObjectURL(file);
}

/**
 * Comprueba si el navegador puede mostrar una vista previa
 * de imagen basada en su MIME type declarado.
 */
export function canPreviewImage(file: File): boolean {
  return file.type.startsWith('image/');
}

/**
 * Comprueba si el navegador puede mostrar una vista previa PDF
 * basada en su MIME type declarado.
 */
export function canPreviewPDF(file: File): boolean {
  return file.type === 'application/pdf';
}

/* =========================================================
   11. FILTRADO Y ORDENACIÓN
========================================================= */

/**
 * Filtra archivos por extensión.
 */
export function filterFilesByExtension(
  files: File[],
  extensions: string[]
): File[] {
  return files.filter(file =>
    hasAllowedExtension(file, extensions)
  );
}

/**
 * Filtra archivos por categoría.
 */
export function filterFilesByCategory(
  files: File[],
  category: FileCategory
): File[] {
  return files.filter(file =>
    getFileCategory(file) === category
  );
}

/**
 * Ordena archivos por nombre.
 */
export function sortFilesByName(
  files: File[],
  ascending = true
): File[] {
  return [...files].sort((a, b) =>
    ascending
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  );
}

/**
 * Ordena archivos por tamaño.
 */
export function sortFilesBySize(
  files: File[],
  ascending = true
): File[] {
  return [...files].sort((a, b) =>
    ascending
      ? a.size - b.size
      : b.size - a.size
  );
}

/**
 * Ordena archivos por fecha de modificación.
 */
export function sortFilesByDate(
  files: File[],
  ascending = true
): File[] {
  return [...files].sort((a, b) =>
    ascending
      ? a.lastModified - b.lastModified
      : b.lastModified - a.lastModified
  );
}

/* =========================================================
   12. HASH DE ARCHIVOS
========================================================= */

/**
 * Calcula el SHA-256 de un archivo.
 *
 * Útil para detectar duplicados por contenido.
 */
export async function calculateFileHash(
  file: File
): Promise<string> {
  const buffer = await file.arrayBuffer();

  const hash = await crypto.subtle.digest(
    'SHA-256',
    buffer
  );

  return Array.from(new Uint8Array(hash))
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Compara dos archivos mediante su contenido SHA-256.
 */
export async function areFilesEqual(
  first: File,
  second: File
): Promise<boolean> {
  if (first.size !== second.size) return false;

  const [firstHash, secondHash] = await Promise.all([
    calculateFileHash(first),
    calculateFileHash(second)
  ]);

  return firstHash === secondHash;
}
