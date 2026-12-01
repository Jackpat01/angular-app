import {
  Injectable,
  inject, effect
} from '@angular/core';

import {
  MatDialog
} from '@angular/material/dialog';

import {
  SessionHeartbeatService
} from './session-heartbeat.service';

import {
  SessionTimeoutStore
} from './session-timeout.store';

import {
  SessionTimeoutDialog
} from '../../shared/dialogs/session-timeout-dialog/session-timeout-dialog';

@Injectable({
  providedIn: 'root'
})
export class SessionCoordinatorService {

  private readonly heartbeat =
    inject(SessionHeartbeatService);

  private readonly store =
    inject(SessionTimeoutStore);

  private readonly dialog =
    inject(MatDialog);

  initialize(): void {

    this.heartbeat.start();

    effect(() => {

      if (
        this.store.showWarning()
      ) {

        this.dialog.open(
          SessionTimeoutDialog,
          {
            disableClose: true
          }
        );

      }

    });
  }
}
