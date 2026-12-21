export interface PermissionContext {
  userId?: string;
  permissions: string[];
  roles: string[];
}

export interface PermissionCheck {
  allowed: boolean;
  missingPermissions: string[];
  missingRoles: string[];
}
