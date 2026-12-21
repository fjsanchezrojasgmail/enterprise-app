import { inject } from '@angular/core';
import {
  CanActivateFn,
  Router
} from '@angular/router';

import { PermissionService } from '../services/permission.service';
import { AccessRequirement } from '../../shared/models/navigation.model';


export const permissionGuard: CanActivateFn = (route) => {
  const permissionService = inject(PermissionService);
  const router = inject(Router);

  const requirement = route.data['access'] as
    | AccessRequirement
    | undefined;

  // Si no hay reglas de acceso, la ruta no requiere este guard.
  if (!requirement) {
    return true;
  }

  if (permissionService.canAccess(requirement)) {
    return true;
  }

  return router.createUrlTree(['/forbidden']);
};
