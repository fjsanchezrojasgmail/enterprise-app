
import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient, HttpContext, HttpParams } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, map, tap } from 'rxjs';
import { PermissionService } from './permission.service';
import { AuthorizationContextService } from './authorization-context.service';

import { SKIP_AUTH } from '../interceptors/auth.context';


/**
 * 1. Angular arranca

   NavigationService carga NAVIGATION_CONFIG.
2. AuthService restaura la sesión

   Recupera el usuario y comprueba su caducidad.
3. AuthorizationContextService

   Reconstruye los roles y permisos del usuario.
4. PermissionService

   Actualiza sus señales de autorización.
5. NavigationService

   Recalcula automáticamente visibleSections.
6. SidebarComponent

   Recibe el menú filtrado y muestra los enlaces correspondientes.
 */

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface LoginUser extends User {
  password: string;
}

interface StoredSession {
  user: User;
  expiresAt: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  private router = inject(Router);
  private permissionService = inject(PermissionService);
  private readonly authorizationContext =
  inject(AuthorizationContextService);

  private readonly apiUrl = 'http://localhost:3000/users';
  private readonly storageKey = 'currentUser';

  // Una hora expresada en milisegundos
  private readonly sessionDuration = 60 * 60 * 1000;

  private expiryTimeout: ReturnType<typeof setTimeout> | null = null;
  private expiresAt: number | null = null;

  private currentUserSignal = signal<User | null>(null);

  currentUser = this.currentUserSignal.asReadonly();

  isLoggedIn = computed(() => this.currentUserSignal() !== null);

  constructor() {
    this.restoreSession();
  }

  login(email: string, password: string): Observable<boolean> {

    const params = new HttpParams()
      .set('email', email.trim());

    return this.http.get<LoginUser[]>(this.apiUrl, {
      params,
      context: new HttpContext().set(SKIP_AUTH,true)
    }).pipe(

      map(users =>
        users.find(user => user.password === password) ?? null
      ),

      tap(user => {
        if (user) {
          const { password, ...safeUser } = user;

          this.startSession(safeUser);
        }
      }),

      map(user => user !== null)
    );
  }

  private startSession(user: User): void {

    this.clearTimer();

    const expiresAt = Date.now() + this.sessionDuration;

    const session: StoredSession = {
      user,
      expiresAt
    };

    sessionStorage.setItem(
      this.storageKey,
      JSON.stringify(session)
    );

    this.expiresAt = expiresAt;
    this.currentUserSignal.set(user);
    // Inicializar roles y permisos.
  this.authorizationContext.initializeForUser(user);

    this.scheduleExpiration();
  }

  private restoreSession(): void {

    const stored = sessionStorage.getItem(this.storageKey);

    if (!stored) {
      return;
    }

    try {
      const session = JSON.parse(stored) as StoredSession;

      if (
        !session.user ||
        typeof session.expiresAt !== 'number' ||
        Date.now() >= session.expiresAt
      ) {
        this.logout();
        return;
      }

      this.expiresAt = session.expiresAt;
      this.currentUserSignal.set(session.user);

      // Reconstruir el contexto después de refrescar.
    this.authorizationContext.initializeForUser(session.user);

      this.scheduleExpiration();

    } catch {
      this.logout();
    }
  }

  private scheduleExpiration(): void {

    this.clearTimer();

    if (this.expiresAt === null) {
      return;
    }

    const remainingTime = this.expiresAt - Date.now();

    if (remainingTime <= 0) {
      this.expireSession();
      return;
    }

    this.expiryTimeout = setTimeout(() => {
      this.expireSession();
    }, remainingTime);
  }

  private expireSession(): void {

    this.logout();

    this.router.navigateByUrl('/login');
  }

  // Comprueba la validez de la sesión antes de permitir navegar
  isSessionValid(): boolean {

    if (
      !this.currentUserSignal() ||
      this.expiresAt === null ||
      Date.now() >= this.expiresAt
    ) {
      this.logout();
      return false;
    }

    return true;
  }

  logout(): void {

    this.clearTimer();

    sessionStorage.removeItem(this.storageKey);

    this.expiresAt = null;
    this.currentUserSignal.set(null);
    // Limpiar contexto de autorización
  this.permissionService.clear();
  this.authorizationContext.clear();
  }

  private clearTimer(): void {

    if (this.expiryTimeout !== null) {
      clearTimeout(this.expiryTimeout);
      this.expiryTimeout = null;
    }
  }
}
