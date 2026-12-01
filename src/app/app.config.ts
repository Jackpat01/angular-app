
import {
  ApplicationConfig,
  provideAppInitializer
} from '@angular/core';

import {
  provideHttpClient,
  withInterceptors
} from '@angular/common/http';

import {
  provideRouter,
  withComponentInputBinding
} from '@angular/router';

import {
  provideAnimationsAsync
} from '@angular/platform-browser/animations/async';

import { routes } from './app.routes';

/*
import {
  credentialsInterceptor
} from './core/http/credentials.interceptor';

import {
  errorInterceptor
} from './core/http/error.interceptor';
*/

import {
  initializeAuthentication
} from './core/auth/authentication.initializer';



export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(
      routes,
      withComponentInputBinding()
    ),

    provideHttpClient(
      withInterceptors([
        // credentialsInterceptor,
        // errorInterceptor
      ])
    ),

    provideAnimationsAsync(),

    provideAppInitializer(
      initializeAuthentication
    )
  ]
};
