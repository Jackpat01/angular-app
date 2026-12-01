import {
  DOCUMENT
} from '@angular/common';

import {
  Injectable,
  inject
} from '@angular/core';

import {
  AuthenticationStore
} from '../../features/authentication/data-access/authentication.store';

import {
  SessionTimeoutStore
} from './session-timeout.store';

@Injectable({
  providedIn: 'root'
})
export class SessionTimeoutService {

  private readonly document =
    inject(DOCUMENT);

  private readonly authStore =
    inject(AuthenticationStore);

  private readonly state =
    inject(SessionTimeoutStore);

  private warningTimer?: number;

  private countdownTimer?: number;

  start(
    warningSeconds: number,
    timeoutSeconds: number
  ): void {

    this.stop();

    const warningPoint =
      (timeoutSeconds - warningSeconds)
      * 1000;

    this.warningTimer =
      window.setTimeout(
        () => {

          this.startWarning(
            warningSeconds
          );

        },
        warningPoint
      );
  }

  private startWarning(
    warningSeconds: number
  ): void {

    this.state.showWarning.set(
      true
    );

    this.state.secondsRemaining.set(
      warningSeconds
    );

    this.countdownTimer =
      window.setInterval(
        () => {

          const remaining =
            this.state.secondsRemaining();

          if (remaining <= 1) {

            this.logout();

            return;
          }

          this.state.secondsRemaining.set(
            remaining - 1
          );

        },
        1000
      );
  }

  continueSession(): void {

    location.reload();
  }

  async logout(): Promise<void> {

    this.stop();

    await this.authStore.logout();

    location.href = '/login';
  }

  stop(): void {

    if (this.warningTimer) {
      clearTimeout(
        this.warningTimer
      );
    }

    if (this.countdownTimer) {
      clearInterval(
        this.countdownTimer
      );
    }

    this.state.showWarning.set(
      false
    );
  }
}
