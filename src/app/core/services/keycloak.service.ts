
import {
  Injectable,
  inject,
  signal,
  computed,
  PLATFORM_ID
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

import Keycloak from 'keycloak-js';
import { environment } from '../../../environment/environment';



/**
 * Información básica del usuario obtenida desde el token.
 *
 * No todos los campos tienen por qué existir.
 * Dependerá de los mappers y claims configurados en Keycloak.
 */
export interface KeycloakUser {
  id: string;
  username: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
}

/**
 * Servicio central de comunicación con Keycloak.
 *
 * Responsabilidades:
 * - Inicializar el adaptador.
 * - Consultar el estado de autenticación.
 * - Iniciar y cerrar sesión.
 * - Renovar el access token.
 * - Obtener los datos del usuario.
 * - Consultar los roles del usuario.
 */
@Injectable({
  providedIn: 'root'
})
export class KeycloakService {

  // ---------------------------------------------------------
  // 1. INYECCIONES
  // ---------------------------------------------------------

  private readonly platformId = inject(PLATFORM_ID);

  private readonly isBrowser = isPlatformBrowser(this.platformId);

  // ---------------------------------------------------------
  // 2. INSTANCIA DE KEYCLOAK
  // ---------------------------------------------------------

  /**
   * Instancia oficial del adaptador JavaScript.
   *
   * Se configura con los datos del servidor,
   * realm y cliente de nuestra aplicación.
   */
  private readonly keycloak = new Keycloak({
    url: environment.keycloak.url,
    realm: environment.keycloak.realm,
    clientId: environment.keycloak.clientId
  });

  // ---------------------------------------------------------
  // 3. ESTADO REACTIVO
  // ---------------------------------------------------------

  /**
   * Indica si el usuario está autenticado.
   */
  private readonly authenticatedSignal = signal(false);

  readonly authenticated = this.authenticatedSignal.asReadonly();

  /**
   * Información del usuario autenticado.
   */
  private readonly userSignal = signal<KeycloakUser | null>(null);

  readonly user = this.userSignal.asReadonly();

  /**
   * Indica si el servicio ha terminado de inicializarse.
   */
  private readonly initializedSignal = signal(false);

  readonly initialized = this.initializedSignal.asReadonly();

  /**
   * Permite consultar el nombre completo del usuario
   * desde cualquier componente.
   */
  readonly username = computed(() => {
    return this.userSignal()?.fullName ?? '';
  });

  // ---------------------------------------------------------
  // 4. CONTROL DE INICIALIZACIÓN
  // ---------------------------------------------------------

  /**
   * Evita inicializar Keycloak más de una vez.
   */
  private initializationPromise: Promise<boolean> | null = null;

  /**
   * Inicializa la comunicación con Keycloak.
   *
   * onLoad:
   * check-sso:
   * Comprueba si existe una sesión activa.
   * Si no existe, deja entrar a la aplicación
   * como usuario no autenticado.
   *
   * login-required:
   * Obliga a iniciar sesión para entrar.
   */
  initialize(): Promise<boolean> {

    // En SSR no podemos inicializar el adaptador del navegador.
    if (!this.isBrowser) {
      return Promise.resolve(false);
    }

    // Si ya se está inicializando, reutilizamos la promesa.
    if (this.initializationPromise) {
      return this.initializationPromise;
    }

    this.initializationPromise = this.keycloak.init({
      onLoad: 'check-sso',

      // Utilizamos Authorization Code Flow con PKCE.
      pkceMethod: 'S256',

      // URL a la que volverá Keycloak.
      redirectUri: window.location.origin,

      // Comprueba si la sesión sigue activa.
      checkLoginIframe: true
    }).then(authenticated => {

      this.authenticatedSignal.set(authenticated);

      if (authenticated) {
        this.loadUser();
      } else {
        this.userSignal.set(null);
      }

      this.initializedSignal.set(true);

      return authenticated;

    }).catch(error => {

      this.authenticatedSignal.set(false);
      this.userSignal.set(null);
      this.initializedSignal.set(true);

      // Permitimos reintentar la inicialización si falla.
      this.initializationPromise = null;

      console.error('Error inicializando Keycloak:', error);

      throw error;
    });

    return this.initializationPromise;
  }

  // ---------------------------------------------------------
  // 5. AUTENTICACIÓN
  // ---------------------------------------------------------

  /**
   * Redirige al formulario de inicio de sesión de Keycloak.
   */
  login(): Promise<void> {

    if (!this.isBrowser) {
      return Promise.resolve();
    }

    return this.keycloak.login({
      redirectUri: window.location.origin
    });
  }

  /**
   * Cierra la sesión en Keycloak.
   *
   * No basta con borrar el estado local:
   * también debemos cerrar la sesión del proveedor.
   */
  logout(): Promise<void> {

    if (!this.isBrowser) {
      return Promise.resolve();
    }

    this.authenticatedSignal.set(false);
    this.userSignal.set(null);

    return this.keycloak.logout({
      redirectUri: window.location.origin
    });
  }

  /**
   * Redirige al formulario de registro de Keycloak.
   * Requiere que el registro esté habilitado en el realm.
   */
  register(): Promise<void> {

    if (!this.isBrowser) {
      return Promise.resolve();
    }

    return this.keycloak.register({
      redirectUri: window.location.origin
    });
  }

  // ---------------------------------------------------------
  // 6. INFORMACIÓN DEL USUARIO
  // ---------------------------------------------------------

  /**
   * Obtiene los datos básicos del usuario
   * a partir del token decodificado.
   */
  private loadUser(): void {

    const token = this.keycloak.tokenParsed;

    if (!token) {
      this.userSignal.set(null);
      return;
    }

    const user: KeycloakUser = {
      id: token.sub ?? '',
      username: token.preferred_username ?? '',
      email: token.email,
      firstName: token.given_name,
      lastName: token.family_name,
      fullName: token.name
    };

    this.userSignal.set(user);
  }

  /**
   * Devuelve el usuario actual.
   */
  getUser(): KeycloakUser | null {
    return this.userSignal();
  }

  /**
   * Devuelve el identificador del usuario.
   */
  getUserId(): string | undefined {
    return this.keycloak.subject;
  }

  /**
   * Devuelve el token de acceso actual.
   *
   * Antes intenta renovarlo si está próximo a caducar.
   */
  async getToken(): Promise<string | null> {

    if (!this.keycloak.authenticated) {
      return null;
    }

    try {
      await this.updateToken();
      return this.keycloak.token ?? null;

    } catch (error) {
      console.error('No se pudo obtener el token:', error);
      return null;
    }
  }

  // ---------------------------------------------------------
  // 7. RENOVACIÓN DEL TOKEN
  // ---------------------------------------------------------

  /**
   * Renueva el token cuando quedan menos de 30 segundos
   * para su expiración.
   *
   * Devuelve true si se ha renovado.
   * Devuelve false si todavía era válido.
   */
  async updateToken(): Promise<boolean> {

    if (!this.keycloak.authenticated) {
      return false;
    }

    try {

      const refreshed = await this.keycloak.updateToken(30);

      if (refreshed) {
        this.loadUser();
      }

      return refreshed;

    } catch (error) {

      console.error('Error renovando el token:', error);

      this.authenticatedSignal.set(false);
      this.userSignal.set(null);

      this.keycloak.clearToken();

      return false;
    }
  }

  // ---------------------------------------------------------
  // 8. ROLES Y AUTORIZACIÓN
  // ---------------------------------------------------------

  /**
   * Obtiene los roles asignados directamente al usuario
   * dentro del realm de Keycloak.
   */
  getRealmRoles(): string[] {

    const roles = this.keycloak.tokenParsed?.realm_access?.roles;

    return roles ?? [];
  }

  /**
   * Obtiene los roles asignados al cliente actual.
   */
  getClientRoles(): string[] {

    const clientId = environment.keycloak.clientId;

    const roles =
      this.keycloak.tokenParsed?.resource_access?.[clientId]?.roles;

    return roles ?? [];
  }

  /**
   * Comprueba si el usuario tiene un rol de realm.
   */
  hasRealmRole(role: string): boolean {
    return this.getRealmRoles().includes(role);
  }

  /**
   * Comprueba si el usuario tiene un rol del cliente.
   */
  hasClientRole(role: string): boolean {
    return this.getClientRoles().includes(role);
  }

  // ---------------------------------------------------------
  // 9. ESTADO DE AUTENTICACIÓN
  // ---------------------------------------------------------

  /**
   * Consulta si existe una sesión autenticada.
   */
  isAuthenticated(): boolean {
    return this.keycloak.authenticated === true;
  }

  /**
   * Devuelve la instancia del adaptador.
   *
   * Mantener privada la instancia es preferible;
   * utiliza los métodos públicos de este servicio.
   */
}
