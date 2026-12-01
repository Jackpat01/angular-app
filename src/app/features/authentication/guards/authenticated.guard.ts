import { inject } from '@angular/core';

import {
  CanActivateFn,
  Router
} from '@angular/router';

import {
  AuthenticationStore
} from '../data-access/authentication.store';

export const authenticatedGuard: CanActivateFn = (
  route,
  routerState
) => {
  const authentication =
    inject(AuthenticationStore);

  const router =
    inject(Router);

  if (authentication.authenticated()) {
    return true;
  }

  return router.createUrlTree(
    ['/login'],
    {
      queryParams: {
        returnUrl: routerState.url
      }
    }
  );
};
