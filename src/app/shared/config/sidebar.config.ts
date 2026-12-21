import { SidebarSection } from '../models/sidebar.model';

export const SIDEBAR_SECTIONS: SidebarSection[] = [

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
            route: '/users'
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
            route: '/organizations'
          },
          {
            id: 'organizations-units',
            label: 'Unidades organizativas',
            icon: 'pi pi-objects-column',
            route: '/organizations/units'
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
            route: '/settings/general'
          },
          {
            id: 'security-settings',
            label: 'Seguridad',
            icon: 'pi pi-lock',
            route: '/settings/security',
            roles: ['ADMIN']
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
