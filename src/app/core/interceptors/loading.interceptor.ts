/*
1. ¿Cómo funcionará?
El funcionamiento será el siguiente:
1. Un componente solicita información.
2. El interceptor detecta la petición y activa el estado de carga.
3. La aplicación muestra un spinner.
4. El servidor responde o se produce un error.
5. El interceptor finaliza la petición y actualiza el estado.
6. Cuando no quedan peticiones pendientes, desaparece el spinner.
Hay un detalle importante: podemos tener varias peticiones simultáneas. Por eso utilizaremos un contador, no un simple booleano.
*/


import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { LoadingService } from '../services/loading.service';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {

  const loadingService = inject(LoadingService);

  loadingService.show();

  return next(req).pipe(
    finalize(() => {
      loadingService.hide();
    })
  );
};
