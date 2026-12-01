import { inject } from '@angular/core';

import {
  AuthenticationStore
} from '../../features/authentication/data-access/authentication.store';

export function initializeAuthentication():
  Promise<void> {

  return inject(
    AuthenticationStore
  ).initialize();
}
