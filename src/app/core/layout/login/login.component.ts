
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { firstValueFrom } from 'rxjs';

import { AuthService } from '../../../core/services/auth.service';
import { PermissionService } from '../../../core/services/permission.service';
import { RolePermissionService } from '../../../core/services/role-permission.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {

  private authService = inject(AuthService);
  private permissionService = inject(PermissionService);
  private rolePermissionService = inject(RolePermissionService);

  private router = inject(Router);
  private route = inject(ActivatedRoute);

  email = '';
  password = '';

  errorMessage = signal('');
  loading = signal(false);

  async onLogin(): Promise<void> {

    this.errorMessage.set('');
    this.loading.set(true);

    try {
      const success = await firstValueFrom(
        this.authService.login(this.email, this.password)
      );

      if (success) {

        // 1. Recuperar el usuario autenticado
        const user = this.authService.currentUser();

        if (!user) {
          throw new Error('No se pudo recuperar el usuario autenticado.');
        }

        // 2. Obtener los roles del usuario
        const roles = [user.role];

        // 3. Resolver los permisos asociados a sus roles
        const permissions =
          this.rolePermissionService.getPermissionsByRoles(roles);

        // 4. Establecer el contexto de autorización
        this.permissionService.setContext({
          userId: user.id,
          roles,
          permissions
        });

        // 5. Navegar al destino solicitado
        const returnUrl =
          this.route.snapshot.queryParamMap.get('returnUrl');

        const destination =
          returnUrl?.startsWith('/') && !returnUrl.startsWith('//')
            ? returnUrl
            : '/dashboard';

        await this.router.navigateByUrl(destination);

      } else {
        this.errorMessage.set('Email o contraseña incorrectos.');
      }

    } catch (error) {
      console.error('Error durante el login:', error);

      this.errorMessage.set(
        'No se pudo completar el inicio de sesión.'
      );
    } finally {
      this.loading.set(false);
    }
  }
}
