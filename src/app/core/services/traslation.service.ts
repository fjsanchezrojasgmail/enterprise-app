
import {
  Injectable,
  computed,
  inject,
  signal
} from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import {
  Language,
  TranslationDictionary,
  TranslationValue
} from '../../shared/models/translation.model';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {

  private readonly http = inject(HttpClient);

  private readonly availableLanguages: Language[] = ['es', 'en'];

  private readonly defaultLanguage: Language = 'es';

  private readonly storageKey = 'app_language';

  private readonly currentLanguageSignal = signal<Language>('es');

  private readonly translationsSignal =
    signal<TranslationDictionary>({});

  private readonly loadedLanguages =
    new Map<Language, TranslationDictionary>();

  readonly currentLanguage =
    this.currentLanguageSignal.asReadonly();

  readonly translations =
    this.translationsSignal.asReadonly();

  readonly isSpanish = computed(
    () => this.currentLanguageSignal() === 'es'
  );

  readonly isEnglish = computed(
    () => this.currentLanguageSignal() === 'en'
  );

  /**
   * Inicializa el idioma de la aplicación.
   * Se puede ejecutar durante el arranque de Angular.
   */
  async initialize(): Promise<void> {
    const savedLanguage = this.getSavedLanguage();

    await this.setLanguage(savedLanguage);
  }

  /**
   * Recupera el idioma guardado.
   */
  private getSavedLanguage(): Language {
    try {
      const saved = localStorage.getItem(this.storageKey);

      if (
        saved &&
        this.availableLanguages.includes(saved as Language)
      ) {
        return saved as Language;
      }
    } catch {
      // Si el almacenamiento no está disponible,
      // utilizamos el idioma predeterminado.
    }

    return this.defaultLanguage;
  }

  /**
   * Comprueba si un idioma está disponible.
   */
  isLanguageAvailable(language: string): language is Language {
    return this.availableLanguages.includes(language as Language);
  }

  /**
   * Cambia el idioma activo.
   */
  async setLanguage(language: Language): Promise<void> {
    if (!this.isLanguageAvailable(language)) {
      throw new Error(`Idioma no soportado: ${language}`);
    }

    let translations = this.loadedLanguages.get(language);

    if (!translations) {
      translations = await firstValueFrom(
        this.http.get<TranslationDictionary>(
          `/assets/i18n/${language}.json`
        )
      );

      this.loadedLanguages.set(language, translations);
    }

    this.translationsSignal.set(translations);
    this.currentLanguageSignal.set(language);

    try {
      localStorage.setItem(this.storageKey, language);
    } catch {
      // El idioma seguirá funcionando en memoria.
    }

    document.documentElement.lang = language;
  }

  /**
   * Devuelve una traducción utilizando una clave.
   *
   * Ejemplo: navigation.dashboard
   */
  translate(
    key: string,
    params?: Record<string, string | number>
  ): string {
    const value = this.getTranslationValue(key);

    if (typeof value !== 'string') {
      return key;
    }

    return this.interpolate(value, params);
  }

  /**
   * Busca una traducción dentro del JSON.
   */
  private getTranslationValue(
    key: string
  ): TranslationValue | undefined {
    const keys = key.split('.');

    let current: TranslationValue | undefined =
      this.translationsSignal();

    for (const part of keys) {
      if (
        typeof current !== 'object' ||
        current === null ||
        !(part in current)
      ) {
        return undefined;
      }

      current = current[part];
    }

    return current;
  }

  /**
   * Sustituye parámetros dentro de una traducción.
   *
   * Ejemplo:
   * "Hola {{name}}"
   */
  private interpolate(
    value: string,
    params?: Record<string, string | number>
  ): string {
    if (!params) return value;

    return value.replace(
      /{{\s*(\w+)\s*}}/g,
      (match, key: string) => {
        return Object.prototype.hasOwnProperty.call(params, key)
          ? String(params[key])
          : match;
      }
    );
  }
}
