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

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

@Injectable({
  providedIn: 'root'
})
export class CacheService {

  private readonly cache = new Map<string, CacheEntry<unknown>>();

  /**
   * Guarda un dato en caché.
   * ttl se expresa en milisegundos.
   */
  set<T>(
    key: string,
    value: T,
    ttl: number = 5 * 60 * 1000
  ): void {

    this.cache.set(key, {
      value,
      expiresAt: Date.now() + ttl
    });
  }

  /**
   * Recupera un dato de caché.
   */
  get<T>(key: string): T | null {

    const entry = this.cache.get(key);

    if (!entry) {
      return null;
    }

    if (Date.now() >= entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }

    return entry.value as T;
  }

  /**
   * Comprueba si existe una entrada válida.
   */
  has(key: string): boolean {
    return this.get(key) !== null;
  }

  /**
   * Elimina una entrada concreta.
   */
  delete(key: string): void {
    this.cache.delete(key);
  }

  /**
   * Elimina entradas por prefijo.
   */
  deleteByPrefix(prefix: string): void {

    for (const key of this.cache.keys()) {
      if (key.startsWith(prefix)) {
        this.cache.delete(key);
      }
    }
  }

  /**
   * Limpia toda la caché.
   */
  clear(): void {
    this.cache.clear();
  }

  /**
   * Devuelve el número de entradas.
   */
  size(): number {
    return this.cache.size;
  }
}
