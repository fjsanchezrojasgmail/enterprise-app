/**
 * Un servicio de caché te permitiría:
- Evitar repetir peticiones HTTP cuando los datos no han cambiado.
- Reducir los tiempos de carga de tablas y listados.
- Mantener información de referencia, como países, provincias, categorías o estados.
- Conservar determinados resultados de búsquedas recientes.
- Evitar solicitar repetidamente información del usuario durante la sesión.
- Reducir las peticiones innecesarias al backend.
 */



import { Injectable } from '@angular/core';

/**
 * Estructura interna de cada entrada de la caché.
 *
 * T representa el tipo de dato almacenado.
 */
interface CacheEntry<T> {
  /**
   * Dato que queremos conservar.
   */
  value: T;

  /**
   * Instante de caducidad expresado en milisegundos.
   */
  expiresAt: number;

  /**
   * Instante en el que se creó o actualizó la entrada.
   */
  createdAt: number;
}

/**
 * Estadísticas de utilización de la caché.
 */
export interface CacheStats {
  entries: number;
  hits: number;
  misses: number;
  evictions: number;
  hitRate: number;
}

@Injectable({
  providedIn: 'root'
})
export class CacheService {

  /**
   * Almacén principal.
   *
   * La clave siempre será un string.
   * El valor será una entrada cuyo contenido puede ser de cualquier tipo.
   *
   * unknown es más seguro que any porque obliga a especificar
   * el tipo cuando recuperamos los datos.
   */
  private readonly cache = new Map<string, CacheEntry<unknown>>();

  /**
   * Tiempo de vida predeterminado: 5 minutos.
   */
  private readonly defaultTTL = 5 * 60 * 1000;

  /**
   * Número máximo de entradas que permitimos almacenar.
   *
   * Cuando se alcanza este límite, eliminamos la entrada
   * más antigua para dejar espacio a una nueva.
   */
  private readonly maxEntries = 100;

  /**
   * Contadores internos de utilización.
   */
  private hits = 0;
  private misses = 0;
  private evictions = 0;


  // ==================================================
  // ALMACENAMIENTO
  // ==================================================

  /**
   * Almacena un dato en caché.
   *
   * @param key Identificador único de la entrada.
   * @param value Información que queremos almacenar.
   * @param ttl Tiempo de vida en milisegundos.
   *
   * Si no indicamos ttl, utilizamos cinco minutos.
   */
  set<T>(
    key: string,
    value: T,
    ttl: number = this.defaultTTL
  ): void {

    // Evitamos claves vacías.
    if (!key.trim()) {
      throw new Error('La clave de caché no puede estar vacía.');
    }

    // Comprobamos que el TTL sea un número válido.
    if (!Number.isFinite(ttl) || ttl < 0) {
      throw new Error('El TTL debe ser un número válido y no negativo.');
    }

    // TTL igual a cero significa que no queremos conservar el dato.
    if (ttl === 0) {
      this.delete(key);
      return;
    }

    // Antes de almacenar, eliminamos las entradas caducadas.
    this.clearExpired();

    const now = Date.now();

    // Si la clave ya existe, la eliminamos para actualizar
    // su posición dentro del Map.
    this.cache.delete(key);

    // Si hemos alcanzado el límite, liberamos espacio.
    if (this.cache.size >= this.maxEntries) {
      this.removeOldestEntry();
    }

    // Guardamos la nueva entrada.
    this.cache.set(key, {
      value,
      createdAt: now,
      expiresAt: now + ttl
    });
  }


  // ==================================================
  // RECUPERACIÓN
  // ==================================================

  /**
   * Recupera un dato de caché.
   *
   * Devuelve:
   * - El dato si existe y no ha caducado.
   * - null si no existe o ha caducado.
   *
   * Importante:
   * No se recomienda almacenar null como dato.
   */
  get<T>(key: string): T | null {

    const entry = this.cache.get(key);

    // No existe la clave.
    if (!entry) {
      this.misses++;
      return null;
    }

    // Comprobamos si ha caducado.
    if (Date.now() >= entry.expiresAt) {
      this.cache.delete(key);
      this.misses++;
      return null;
    }

    // La entrada existe y sigue siendo válida.
    this.hits++;

    // Recuperamos el dato con el tipo solicitado.
    return entry.value as T;
  }


  // ==================================================
  // COMPROBACIÓN DE EXISTENCIA
  // ==================================================

  /**
   * Comprueba si existe una entrada válida.
   *
   * A diferencia de get(), este método no cuenta
   * la operación como un acierto o un fallo.
   */
  has(key: string): boolean {

    const entry = this.cache.get(key);

    if (!entry) {
      return false;
    }

    if (Date.now() >= entry.expiresAt) {
      this.cache.delete(key);
      return false;
    }

    return true;
  }


  // ==================================================
  // ELIMINACIÓN
  // ==================================================

  /**
   * Elimina una entrada concreta.
   */
  delete(key: string): void {
    this.cache.delete(key);
  }

  /**
   * Elimina todas las entradas que comienzan
   * por un determinado prefijo.
   *
   * Ejemplo:
   * deleteByPrefix('users:')
   *
   * Eliminaría:
   * users:list
   * users:1
   * users:2
   * users:roles
   */
  deleteByPrefix(prefix: string): void {

    for (const key of this.cache.keys()) {

      if (key.startsWith(prefix)) {
        this.cache.delete(key);
      }

    }
  }

  /**
   * Elimina toda la caché.
   *
   * No reinicia las estadísticas de utilización.
   */
  clear(): void {
    this.cache.clear();
  }


  // ==================================================
  // CADUCIDAD
  // ==================================================

  /**
   * Recorre todas las entradas y elimina las caducadas.
   *
   * La limpieza se realiza bajo demanda:
   * no necesitamos mantener un temporizador permanente.
   */
  clearExpired(): void {

    const now = Date.now();

    for (const [key, entry] of this.cache.entries()) {

      if (now >= entry.expiresAt) {
        this.cache.delete(key);
      }

    }
  }


  // ==================================================
  // CONTROL DEL TAMAÑO
  // ==================================================

  /**
   * Devuelve el número de entradas válidas.
   */
  size(): number {

    // Limpiamos primero las entradas caducadas.
    this.clearExpired();

    return this.cache.size;
  }

  /**
   * Elimina la entrada más antigua del Map.
   *
   * Map conserva el orden de inserción.
   * Por eso la primera clave corresponde a la entrada
   * que lleva más tiempo sin ser insertada o actualizada.
   */
  private removeOldestEntry(): void {

    const oldestKey = this.cache.keys().next().value;

    if (oldestKey !== undefined) {
      this.cache.delete(oldestKey);
      this.evictions++;
    }
  }


  // ==================================================
  // ESTADÍSTICAS
  // ==================================================

  /**
   * Devuelve información sobre el funcionamiento
   * de la caché.
   */
  getStats(): CacheStats {

    const totalRequests = this.hits + this.misses;

    return {
      entries: this.size(),
      hits: this.hits,
      misses: this.misses,
      evictions: this.evictions,

      // Porcentaje de solicitudes atendidas desde caché.
      hitRate: totalRequests > 0
        ? (this.hits / totalRequests) * 100
        : 0
    };
  }

  /**
   * Reinicia los contadores estadísticos.
   *
   * No elimina los datos almacenados.
   */
  resetStats(): void {
    this.hits = 0;
    this.misses = 0;
    this.evictions = 0;
  }

}
