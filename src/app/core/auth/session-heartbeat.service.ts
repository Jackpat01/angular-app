import {
  DestroyRef,
  Injectable,
  inject
} from '@angular/core';

import {
  interval
} from 'rxjs';

import {
  takeUntilDestroyed
} from '@angular/core/rxjs-interop';

import {
  AuthenticationApiService
} from '../../features/authentication/data-access/authentication-api.service';

@Injectable({
  providedIn: 'root'
})
export class SessionHeartbeatService {

  private readonly api =
    inject(AuthenticationApiService);

  private readonly destroyRef =
    inject(DestroyRef);

  start(): void {

    interval(5 * 60 * 1000)
      .pipe(
        takeUntilDestroyed(
          this.destroyRef
        )
      )
      .subscribe(() => {

        this.api.heartbeat()
          .subscribe();

      });
  }
}
