
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal
} from '@angular/core';

import {
  DomSanitizer,
  SafeHtml
} from '@angular/platform-browser';

import { Router } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { AuthenticationStore } from '../../data-access/authentication.store';

@Component({
  imports: [
    MatButtonModule,
    MatCardModule,
    MatProgressSpinnerModule
  ],
  selector: 'ohfi-accept-terms',
  styleUrl: './accept-terms.css',
  templateUrl: './accept-terms.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AcceptTerms
  implements OnInit {

  private readonly authStore =
    inject(AuthenticationStore);

  private readonly router =
    inject(Router);

  private readonly sanitizer =
    inject(DomSanitizer);

  readonly loading =
    signal(true);

  readonly submitting =
    signal(false);


  readonly termsHtml =
    signal('');


  readonly canSubmit = computed(
    () =>
      !this.loading() &&
      !this.submitting()
  );

  async ngOnInit(): Promise<void> {

    try {
      const response =
        await this.authStore.getTermsOfUse();

      this.termsHtml.set(
        response.eulaHtml
      );
    } finally {
      this.loading.set(false);
    }
  }

  async acceptTerms(): Promise<void> {
    try {
      this.submitting.set(true);

      await this.authStore.acceptTermsOfUse();

      await this.router.navigateByUrl(
        '/portal/dashboard'
      );
    }
    finally {
      this.submitting.set(false);
    }
  }
}
