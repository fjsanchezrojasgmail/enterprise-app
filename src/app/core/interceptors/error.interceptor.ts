/*

i una petición falla, el interceptor puede detectar el error, identificar su código HTTP y decidir qué hacer.
1. ¿Qué errores puede gestionar?
Código HTTP	Significado	Comportamiento habitual
400	Solicitud incorrecta	Mostrar mensaje de validación
401	No autenticado	Redirigir al login
403	Sin permisos	Mostrar acceso denegado
404	Recurso no encontrado	Mostrar mensaje informativo
500	Error del servidor	Mostrar error general
0	Error de conexión	Avisar de que no hay conexión
También puede gestionar errores inesperados que no tengan un código HTTP.

*/


import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {

      let message = 'Ha ocurrido un error inesperado.';

      if (error.status === 0) {
        message = 'No se ha podido conectar con el servidor.';
      } else {
        switch (error.status) {
          case 400:
            message = 'La solicitud enviada no es válida.';
            break;

          case 401:
            message = 'Tu sesión no está autenticada.';
            void router.navigateByUrl('/login');
            break;

          case 403:
            message = 'No tienes permisos para realizar esta acción.';
            break;

          case 404:
            message = 'El recurso solicitado no existe.';
            break;

          case 500:
            message = 'Error interno del servidor.';
            break;
        }
      }

      console.error('[HTTP Error]', {
        url: req.url,
        status: error.status,
        message,
        error
      });

      return throwError(() => ({
        status: error.status,
        message,
        originalError: error
      }));
    })
  );
};
