
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';
import {
  form,
  FormField,
  required
} from '@angular/forms/signals';

import {
  MatFormFieldModule
} from '@angular/material/form-field';

import {
  MatInputModule
} from '@angular/material/input';

import {
  MatButtonModule
} from '@angular/material/button';

import {
  MatCardModule
} from '@angular/material/card';

import {
  MatProgressSpinnerModule
} from '@angular/material/progress-spinner';

import { AuthenticationStore } from '../../data-access/authentication.store';
import {MatIcon} from '@angular/material/icon';

interface LoginFormModel {
  email: string;
  password: string;
}

@Component({
  imports: [
    FormField,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIcon
  ],
//  selector: 'ohfi-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Login {

  private readonly activatedRoute =
    inject(ActivatedRoute);


  private readonly authStore =
    inject(AuthenticationStore);

  private readonly router =
    inject(Router);

  readonly model =
    signal<LoginFormModel>({
      email: '',
      password: ''
    });

  readonly loginForm = form(
    this.model,
    schema => {
      required(schema.email);
      required(schema.password);
    }
  );

  readonly loading =
    this.authStore.loading;

  readonly errorMessage =
    this.authStore.errorMessage;

  readonly canSubmit = computed(
    () =>
      !this.loading() &&
      this.loginForm().valid()
  );

  async submit(): Promise<void> {
    if (!this.loginForm().valid()) {
      return;
    }

    const value =
      this.loginForm().value();

    const response =
      await this.authStore.login({
        email: value.email,
        password: value.password
      });

    if (!response.authenticated) {
      return;
    }

    if (response.requiresTermsAcceptance) {
      await this.router.navigate([
        '/accept-terms'
      ]);

      return;
    }

    await this.authStore.refreshSession();


    const returnUrl =
      this.activatedRoute.snapshot.queryParamMap.get(
        'returnUrl'
      );

    const destination =
      this.isSafeLocalUrl(returnUrl)
        ? returnUrl
        : response.redirectUrl ??
        '/portal';

    await this.router.navigateByUrl(destination);
  }


  private isSafeLocalUrl(
    value: string | null
  ): value is string {

    return !!value &&
      value.startsWith('/') &&
      !value.startsWith('//') &&
      !value.includes('://');
  }
}
