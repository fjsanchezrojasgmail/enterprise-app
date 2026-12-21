
import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';
import { LoginComponent } from './core/layout/login/login.component';
import { authGuard, authChildGuard } from './core/guards/auth.guard';


export const routes: Routes = [

  // Ruta pública
  {
    path: 'login',
    component: LoginComponent
  },

    {
        path: '',
        component: MainLayoutComponent,
        canActivate: [authGuard],
        canActivateChild: [authChildGuard],
        children: [

            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            },

            {
                path: 'dashboard',
                loadComponent: () =>
                    import('../app/features/dashboard/dashboard.component')
                        .then(m => m.DashboardComponent),
                data: {
                    title: 'Dashboard',
                    breadcrumb: 'Dashboard'
                }
            },

            {
                path: 'users',
                loadComponent: () =>
                    import('../app/features/users/users.component')
                        .then(m => m.UsersComponent),
                data: {
                    title: 'Usuarios',
                    breadcrumb: 'Usuarios'
                }
            },

            {
                path: 'organization',
                loadComponent: () =>
                    import('../app/features/organization/organization.component')
                        .then(m => m.OrganizationComponent),
                data: {
                    title: 'Organización',
                    breadcrumb: 'Organización'
                }
            }

        ]
    },
    {
    path: 'users',
    data: { breadcrumb: 'Usuarios' },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/users/users.component')
            .then(m => m.UsersComponent)
      },
      {
        path: 'create',
        loadComponent: () =>
          import('./features/users/user-create/user-create.component')
            .then(m => m.UserCreateComponent),
        data: { breadcrumb: 'Nuevo usuario' }
      },
      {
        path: 'edit/:id',
        loadComponent: () =>
          import('./features/users/user-edit/user-edit.component')
            .then(m => m.UserEditComponent),
        data: { breadcrumb: 'Editar usuario' }
      }
    ]
  },

    {
        path: '**',
        redirectTo: 'dashboard'
    }

];

