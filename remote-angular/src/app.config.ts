import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';

import { provideCharts, withDefaultRegisterables } from 'ng2-charts';
// import { AuthAndLoggingInterceptor } from './shared/auth-and-logging.interceptor.ts';

// const authAndLoggingInterceptorFn = (req: any, next: any) => {
//   return new AuthAndLoggingInterceptor().intercept(req, next);
// };

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(
      withFetch(),
      // withInterceptors([authAndLoggingInterceptorFn])
    ),
    provideCharts(withDefaultRegisterables()),
  ]
};
