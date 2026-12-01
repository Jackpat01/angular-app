import { inject } from '@angular/core';

import {
  CanActivateFn,
  Router
} from '@angular/router';

import {
  AuthenticationStore
} from '../data-access/authentication.store';

export const acceptedTermsGuard: CanActivateFn = () => {
  const authentication =
    inject(AuthenticationStore);

  const router =
    inject(Router);

  if (!authentication.authenticated()) {
    return router.createUrlTree([
      '/login'
    ]);
  }

  if (!authentication.acceptedTerms()) {
    return router.createUrlTree([
      '/accept-terms'
    ]);
  }

  return true;
};
