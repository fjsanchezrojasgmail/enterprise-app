export const ROLE_PERMISSIONS: Record<string, string[]> = {
  admin: [
    'dashboard.view',

    'users.view',
    'users.read',
    'users.create',
    'users.edit',
    'users.delete',

    'clients.view',
    'clients.create',
    'clients.edit',
    'clients.delete',

    'orders.view',
    'orders.create',
    'orders.edit',
    'orders.delete',

    'settings.view',
    'settings.edit',

    'roles.read'
  ],

  user: [
    'dashboard.view',

    'clients.view',
    'orders.view',
    'orders.create'
  ]
};

/**
 * Obtiene todos los permisos asociados a uno o varios roles.
 */
export function getPermissionsForRoles(
  roles: readonly string[]
): string[] {

  return [
    ...new Set(
      roles.flatMap(role =>
        ROLE_PERMISSIONS[role] ?? []
      )
    )
  ];
}
