
import {
  ChangeDetectionStrategy,
  Component,
  inject
} from '@angular/core';

import {
  MatButtonModule
} from '@angular/material/button';

import {
  MatDialogModule
} from '@angular/material/dialog';

import {
  SessionTimeoutStore
} from '../../../core/auth/session-timeout.store';

import {
  SessionTimeoutService
} from '../../../core/auth/session-timeout.service';


@Component({
  imports: [
    MatDialogModule,
    MatButtonModule
  ],
  selector: 'ohfi-session-timeout-dialog',
  styleUrl: './session-timeout-dialog.css',
  templateUrl: './session-timeout-dialog.html',
  changeDetection:
  ChangeDetectionStrategy.OnPush

})
export class SessionTimeoutDialog {
  readonly timeoutStore =
    inject(SessionTimeoutStore);

  private readonly timeoutService =
    inject(SessionTimeoutService);

  continueSession(): void {

    this.timeoutService
      .continueSession();
  }

  logout(): void {

    this.timeoutService
      .logout();
  }
}
