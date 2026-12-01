import {
  Injectable,
  computed,
  inject,
  signal
} from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import {
  catchError,
  of,
  tap
} from 'rxjs';

import {
  EMPTY_SHELL_CONTEXT,
  ShellContext
} from './shell.models';

@Injectable({
  providedIn: 'root'
})
export class ShellContextService {

  private readonly http =
    inject(HttpClient);

  private readonly state =
    signal<ShellContext>(
      EMPTY_SHELL_CONTEXT
    );

  readonly context =
    this.state.asReadonly();

  readonly isAuthenticated =
    computed(
      () => !!this.state().username
    );

  load() {

    return this.http
      .get<ShellContext>(
        '/api/shell/context'
      )
      .pipe(
        tap(context => {
          this.state.set(
            context
          );
        }),

        catchError(() => {

          this.state.set(
            EMPTY_SHELL_CONTEXT
          );

          return of(
            EMPTY_SHELL_CONTEXT
          );
        })
      );
  }

  hasFeature(
    feature: string
  ): boolean {

    return this.state()
      .features
      .includes(feature);
  }
}
