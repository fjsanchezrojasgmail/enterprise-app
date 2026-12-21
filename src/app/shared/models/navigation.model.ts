import { MenuItem } from 'primeng/api';

export type BadgeSeverity =
  | 'success'
  | 'info'
  | 'warn'
  | 'danger'
  | 'secondary'
  | 'contrast';

export interface NavigationItem {
  id: string;
  label: string;
  icon?: string;

  route?: string;
  externalUrl?: string;

  permissions?: string[];
  roles?: string[];

  /**
   * Si es true, requiere TODOS los permisos indicados.
   * Si es false, basta con uno.
   */
  requireAllPermissions?: boolean;

  /**
   * Si es true, requiere TODOS los roles indicados.
   * Si es false, basta con uno.
   */
  requireAllRoles?: boolean;

  children?: NavigationItem[];

  disabled?: boolean;
  badge?: string;
  badgeSeverity?: BadgeSeverity;

  /**
   * Permite asociar metadatos adicionales a la opción.
   */
  data?: Record<string, unknown>;
}

export interface NavigationSection {
  id: string;
  label?: string;
  items: NavigationItem[];
}

export interface NavigationAccessContext {
  permissions: string[];
  roles: string[];
}

export interface AccessRequirement {
  permissions?: string[];
  roles?: string[];
  requireAllPermissions?: boolean;
  requireAllRoles?: boolean;
}
