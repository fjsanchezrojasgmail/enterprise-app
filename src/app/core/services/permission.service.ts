import {
  Injectable,
  computed,
  signal
} from '@angular/core';
import { PermissionCheck, PermissionContext } from '../../shared/models/permission.model';
import { AccessRequirement, NavigationAccessContext } from '../../shared/models/navigation.model';



@Injectable({
  providedIn: 'root'
})
export class PermissionService {


  private readonly context = signal<PermissionContext>({
    permissions: [],
    roles: []
  });

  readonly permissions = computed(
    () => this.context().permissions
  );

  readonly roles = computed(
    () => this.context().roles
  );

  readonly userId = computed(
    () => this.context().userId
  );

  /**
   * Establece el contexto de autorización del usuario.
   * Debe ejecutarse después de autenticar o recuperar la sesión.
   */
  setContext(context: PermissionContext): void {
    this.context.set({
      userId: context.userId,
      permissions: [...new Set(context.permissions)],
      roles: [...new Set(context.roles)]
    });

  }

  /**
   * Actualiza únicamente los permisos y roles.
   */
  setAccessContext(context: NavigationAccessContext): void {
    this.context.update(current => ({
      ...current,
      permissions: [...new Set(context.permissions)],
      roles: [...new Set(context.roles)]
    }));

  }

  /**
   * Comprueba si el usuario tiene un permiso.
   */
  hasPermission(permission: string): boolean {
    return this.permissions().includes(permission);
  }

  /**
   * Comprueba si tiene todos los permisos.
   */
  hasAllPermissions(permissions: string[]): boolean {
    return permissions.every(permission =>
      this.hasPermission(permission)
    );
  }

  /**
   * Comprueba si tiene al menos uno de los permisos.
   */
  hasAnyPermission(permissions: string[]): boolean {
    return permissions.some(permission =>
      this.hasPermission(permission)
    );
  }

  /**
   * Comprueba si tiene un rol.
   */
  hasRole(role: string): boolean {
    return this.roles().includes(role);
  }

  /**
   * Comprueba si tiene todos los roles.
   */
  hasAllRoles(roles: string[]): boolean {
    return roles.every(role => this.hasRole(role));
  }

  /**
   * Comprueba si tiene al menos uno de los roles.
   */
  hasAnyRole(roles: string[]): boolean {
    return roles.some(role => this.hasRole(role));
  }

  /**
   * Comprueba una regla completa de autorización.
   *
   * Los permisos y roles se evalúan conjuntamente:
   * debe superar ambas comprobaciones si ambas están definidas.
   */
  canAccess(requirement: AccessRequirement): boolean {
    const permissions = requirement.permissions ?? [];
    const roles = requirement.roles ?? [];

    const permissionsAllowed =
      permissions.length === 0 ||
      (
        requirement.requireAllPermissions
          ? this.hasAllPermissions(permissions)
          : this.hasAnyPermission(permissions)
      );

    const rolesAllowed =
      roles.length === 0 ||
      (
        requirement.requireAllRoles
          ? this.hasAllRoles(roles)
          : this.hasAnyRole(roles)
      );


    return permissionsAllowed && rolesAllowed;
  }

  /**
   * Devuelve información detallada de una comprobación.
   */
  checkAccess(requirement: AccessRequirement): PermissionCheck {
    const permissions = requirement.permissions ?? [];
    const roles = requirement.roles ?? [];

    const missingPermissions = permissions.filter(permission =>
      !this.hasPermission(permission)
    );

    const missingRoles = roles.filter(role =>
      !this.hasRole(role)
    );



    return {
      allowed: this.canAccess(requirement),
      missingPermissions,
      missingRoles
    };
  }

  /**
   * Limpia el contexto al cerrar sesión.
   */
  clear(): void {
    this.context.set({
      permissions: [],
      roles: []
    });
  }
}
