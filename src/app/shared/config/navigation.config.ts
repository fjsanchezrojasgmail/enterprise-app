import { NavigationSection } from "../models/navigation.model";

/**
 * navigation.config.ts - Define las secciones, elementos, roles y permisos.

NavigationService

Obtiene el menú y filtra recursivamente sus elementos.

PermissionService

Comprueba roles y permisos mediante canAccess().

SidebarComponent

Pinta únicamente los elementos autorizados y gestiona su expansión.
 */


export const NAVIGATION_CONFIG: NavigationSection[] = [
  {
    id: 'main',
    label: 'Principal',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'pi pi-home',
        route: '/dashboard'
      },
      {
        id: 'analytics',
        label: 'Analítica',
        icon: 'pi pi-chart-bar',
        route: '/analytics',
        permissions: ['analytics.read'],
        badge: 'Nuevo',
        badgeSeverity: 'info'
      }
    ]
  },
  {
    id: 'management',
    label: 'Gestión',
    items: [
      {
        id: 'users',
        label: 'Usuarios',
        icon: 'pi pi-users',
        children: [
          {
            id: 'users-list',
            label: 'Listado de usuarios',
            icon: 'pi pi-list',
            route: '/users',
            permissions: ['users.read']
          },
          {
            id: 'users-create',
            label: 'Crear usuario',
            icon: 'pi pi-user-plus',
            route: '/users/create',
            permissions: ['users.create']
          },
          {
            id: 'users-roles',
            label: 'Roles y permisos',
            icon: 'pi pi-shield',
            route: '/users/roles',
            permissions: ['roles.read']
          }
        ]
      },
      {
        id: 'organizations',
        label: 'Organizaciones',
        icon: 'pi pi-sitemap',
        children: [
          {
            id: 'organizations-list',
            label: 'Organizaciones',
            icon: 'pi pi-building',
            route: '/organizations',
            permissions: ['organizations.read']
          },
          {
            id: 'organizations-units',
            label: 'Unidades organizativas',
            icon: 'pi pi-objects-column',
            route: '/organizations/units',
            permissions: ['organizations.units.read']
          }
        ]
      },
      {
        id: 'products',
        label: 'Productos',
        icon: 'pi pi-box',
        route: '/products',
        permissions: ['products.read']
      }
    ]
  },
  {
    id: 'system',
    label: 'Sistema',
    items: [
      {
        id: 'settings',
        label: 'Configuración',
        icon: 'pi pi-cog',
        children: [
          {
            id: 'general-settings',
            label: 'General',
            icon: 'pi pi-sliders-h',
            route: '/settings/general',
            permissions: ['settings.read']
          },
          {
            id: 'security-settings',
            label: 'Seguridad',
            icon: 'pi pi-lock',
            route: '/settings/security',
            roles: ['admin']
          }
        ]
      },
      {
        id: 'documentation',
        label: 'Documentación',
        icon: 'pi pi-book',
        externalUrl: 'https://angular.dev'
      }
    ]
  }
];
