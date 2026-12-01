import { inject } from '@angular/core';

import {
  CanActivateFn,
  Router
} from '@angular/router';

import {
  AuthenticationStore
} from '../data-access/authentication.store';

export const anonymousGuard: CanActivateFn = () => {
  const authentication =
    inject(AuthenticationStore);

  if (!authentication.authenticated()) {
    return true;
  }

  const destination =
    authentication.acceptedTerms()
      ? '/portal'
      : '/accept-terms';

  return inject(Router).createUrlTree([
    destination
  ]);
};
