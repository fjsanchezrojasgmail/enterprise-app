import { Injectable } from '@angular/core';
import { ROLE_PERMISSIONS } from '../../shared/config/role-permissions.model';

@Injectable({
  providedIn: 'root'
})
export class RolePermissionService {

  /**
   * Obtiene todos los permisos asociados a uno o varios roles.
   */
  getPermissionsByRoles(roles: string[]): string[] {
    const permissions = roles.flatMap(
      role => ROLE_PERMISSIONS[role] ?? []
    );

    return [...new Set(permissions)];
  }

  /**
   * Comprueba si un rol está definido.
   */
  hasRole(role: string): boolean {
    return Object.prototype.hasOwnProperty.call(
      ROLE_PERMISSIONS,
      role
    );
  }
}
