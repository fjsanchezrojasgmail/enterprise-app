import { Injectable, inject } from '@angular/core';

import { PermissionService } from './permission.service';
import { User } from './auth.service';
import { getPermissionsForRoles } from '../../shared/config/role-permissions.model';



@Injectable({
  providedIn: 'root'
})
export class AuthorizationContextService {

  private readonly permissionService = inject(PermissionService);

  /**
   * Inicializa los permisos y roles del usuario.
   */
  initializeForUser(user: User): void {

    const roles = [user.role];

    const permissions = getPermissionsForRoles(roles);

    this.permissionService.setContext({
      userId: user.id,
      roles,
      permissions
    });

    console.log('Contexto de autorización:', {
      userId: user.id,
      roles,
      permissions
    });
  }

  /**
   * Limpia el contexto de autorización.
   */
  clear(): void {
    this.permissionService.clear();
  }
}
