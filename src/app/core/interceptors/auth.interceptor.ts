
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { throwError } from 'rxjs';

import { AuthService } from '../services/auth.service';
import { SKIP_AUTH } from './auth.context';

import { ConstantsService } from "../services/constants.service";

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);
  const router = inject(Router);
  //const constants = inject(ConstantsService);



  const isPublicResource =
    req.url.includes('/assets/i18n/');

    const apiUrl = ConstantsService.get("api");

    // Peticiones marcadas expresamente como públicas
  if (req.context.get(SKIP_AUTH) || isPublicResource) {
    return next(req);
  }


  // Solo protegemos las peticiones a nuestra API.
  // Los JSON de traducciones y otros recursos no necesitan sesión.
  //const isApiRequest = req.url.startsWith(apiUrl.baseUrl + '/');
  const isApiRequest = req.url.startsWith('http://localhost:3000/');

  if (!isApiRequest) {
    return next(req);
  }
  // Petición pública utilizada para el login de pruebas
  /*const isLoginRequest =
    req.method === 'GET' &&
    req.url === 'http://localhost:3000/users';

  if (isLoginRequest) {
    return next(req);
  }*/

  // Comprobar la sesión
  if (!authService.isSessionValid()) {

    router.navigateByUrl('/login');

    return throwError(() =>
      new Error('Sesión caducada. Debes iniciar sesión.')
    );
  }

  // Preparado para JWT en futuras versiones
  // const token = authService.getToken();
  //
  // if (token) {
  //   req = req.clone({
  //     setHeaders: {
  //       Authorization: `Bearer ${token}`
  //     }
  //   });
  // }

  return next(req);
};
