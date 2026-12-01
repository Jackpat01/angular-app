import {
  Injectable,
  computed,
  signal
} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SessionTimeoutStore {

  readonly showWarning =
    signal(false);

  readonly secondsRemaining =
    signal(120);

  readonly expired =
    computed(
      () => this.secondsRemaining() <= 0
    );

}
