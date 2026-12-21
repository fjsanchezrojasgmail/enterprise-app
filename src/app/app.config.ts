import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';


import Aura from '@primeuix/themes/aura';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { authInterceptor } from './core/interceptors/auth.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { loggingInterceptor } from './core/interceptors/logging.interceptor';
import { loadingInterceptor } from './core/interceptors/loading.interceptor';
import { timeoutInterceptor } from './core/interceptors/timeout.interceptor';
import { MessageService } from 'primeng/api';

import { TranslationService } from './core/services/traslation.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([
    authInterceptor,
    loadingInterceptor,
    errorInterceptor,
    loggingInterceptor,
    timeoutInterceptor
  ])
    ),
    provideAnimationsAsync(),
    MessageService,
    providePrimeNG({
      license: 'eyJpZCI6IjdlOTMwZDZlLTY5NmQtNDZkOS05Nzg5LWIyY2IyMmQ2NmZlMyIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTc2MTcwNDQsImV4cCI6MTgyOTE1MzA0NH0.ux7qDR4pXfKRJPDMDcHzrYP7QsTuTi-VH1zHNxkXaMtcwvzkBUShrasFoFoHkP1dvc_Vy2toQVziBnA-5iL7Aw',
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: '.app-dark'
        }
      },
      ripple: true
    }),
    provideAppInitializer(() => {
      return inject(TranslationService).initialize();
    })
  ]
};
