
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { timeout, catchError, throwError } from 'rxjs';

const REQUEST_TIMEOUT = 15000; // 15 segundos

export const timeoutInterceptor: HttpInterceptorFn = (req, next) => {

  return next(req).pipe(

    timeout({
      each: REQUEST_TIMEOUT
    }),

    catchError(error => {

      if (error.name === 'TimeoutError') {

        const timeoutError = new HttpErrorResponse({
          error: {
            message: 'La petición ha superado el tiempo máximo de espera.'
          },
          status: 408,
          statusText: 'Request Timeout',
          url: req.urlWithParams
        });

        console.warn(
          `[HTTP TIMEOUT] ${req.method} ${req.urlWithParams}`
        );

        return throwError(() => timeoutError);
      }

      return throwError(() => error);
    })

  );
};
