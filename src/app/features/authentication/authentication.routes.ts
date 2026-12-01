
import { Routes } from '@angular/router';

import {
  anonymousGuard
} from './guards/anonymous.guard';

import {
  termsRequiredGuard
} from './guards/terms-required.guard';


export const AUTHENTICATION_ROUTES: Routes = [
  {
    path: 'login',

    canActivate: [
      anonymousGuard
    ],
    loadComponent: () =>
      import('./pages/login/login')
        .then(m => m.Login),
    data: {
      title: 'Login'
    }
  },
  {
    path: 'accept-terms',

    canActivate: [
      termsRequiredGuard
    ],
    loadComponent: () =>
      import('./pages/accept-terms/accept-terms')
        .then(m => m.AcceptTerms),
    data: {
      title: 'Accept Terms of Use'
    }
  }
];
