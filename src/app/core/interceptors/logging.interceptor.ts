
import { HttpInterceptorFn } from '@angular/common/http';
import { tap, finalize } from 'rxjs';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {

  const startTime = Date.now();

  console.groupCollapsed(
    `%c[HTTP REQUEST] ${req.method} ${req.urlWithParams}`,
    'color: #2563eb; font-weight: bold;'
  );

  console.log('Método:', req.method);
  console.log('URL:', req.urlWithParams);
  console.log('Hora:', new Date(startTime).toLocaleTimeString());

  console.groupEnd();

  return next(req).pipe(

    tap({
      next: (event) => {
        if (event.type === 4) {
          const duration = Date.now() - startTime;

          console.groupCollapsed(
            `%c[HTTP RESPONSE] ${req.method} ${req.urlWithParams}`,
            'color: #16a34a; font-weight: bold;'
          );

          console.log('Estado:', event.status);
          console.log('Duración:', `${duration} ms`);
          console.log('Respuesta:', event.body);

          console.groupEnd();
        }
      },

      error: (error) => {
        console.groupCollapsed(
          `%c[HTTP ERROR] ${req.method} ${req.urlWithParams}`,
          'color: #dc2626; font-weight: bold;'
        );

        console.log('Estado:', error.status);
        console.log('Mensaje:', error.message);

        console.groupEnd();
      }
    }),

    finalize(() => {
      const duration = Date.now() - startTime;

      console.log(
        `%c[HTTP FINISHED] ${req.method} ${req.urlWithParams} - ${duration} ms`,
        'color: #64748b;'
      );
    })

  );
};
