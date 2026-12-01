import {
  Injectable,
  computed,
  inject,
  signal
} from '@angular/core';

import { firstValueFrom } from 'rxjs';

import { AuthenticationApiService } from './authentication-api.service';

import {
  LoginRequestDto,
  LoginResponseDto,
  SessionResponseDto,
  TermsOfUseResponseDto
} from './authentication.dtos';

import {
  AuthenticationState,
  UserSession
} from './authentication.models';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationStore {
  private readonly api =
    inject(AuthenticationApiService);

  readonly state =
    signal<AuthenticationState>({
      initialized: false,
      loading: false,
      authenticated: false,
      user: null,
      errorMessage: null
    });

  readonly loading = computed(
    () => this.state().loading
  );

  readonly authenticated = computed(
    () => this.state().authenticated
  );

  readonly currentUser = computed(
    () => this.state().user
  );

  readonly errorMessage = computed(
    () => this.state().errorMessage
  );

  readonly acceptedTerms = computed(
    () => this.state().user?.acceptedTerms ?? false
  );


  async initialize(): Promise<void> {
    if (this.initialized()) {
      return;
    }

    try {
      this.patchState({
        loading: true,
        errorMessage: null
      });

      const session = await firstValueFrom(
        this.api.getSession()
      );

      this.applySession(session);
    } catch {
      this.reset();
    } finally {
      this.patchState({
        initialized: true,
        loading: false
      });
    }
  }


  async login(
    request: LoginRequestDto
  ): Promise<LoginResponseDto> {
    try {
      this.patchState({
        loading: true,
        errorMessage: null
      });

      const response =
        await firstValueFrom(
          this.api.login(request)
        );

      if (!response.authenticated) {
        this.patchState({
          errorMessage:
            response.errorMessage ??
            'Authentication failed.'
        });
      }

      return response;
    }
    finally {
      this.patchState({
        loading: false
      });
    }
  }

  async refreshSession(): Promise<void> {
    const session =
      await firstValueFrom(
        this.api.getSession()
      );

    this.applySession(session);
  }

  async acceptTermsOfUse(): Promise<void> {
    await firstValueFrom(
      this.api.acceptTermsOfUse()
    );

    const currentUser =
      this.currentUser();

    if (!currentUser) {
      return;
    }

    this.patchState({
      user: {
        ...currentUser,
        acceptedTerms: true
      }
    });
  }

  async getTermsOfUse():
    Promise<TermsOfUseResponseDto> {

    return firstValueFrom(
      this.api.getTermsOfUse()
    );
  }

  async heartbeat(): Promise<void> {
    await firstValueFrom(
      this.api.heartbeat()
    );
  }

  async logout(): Promise<void> {
    try {
      await firstValueFrom(
        this.api.logout()
      );
    }
    finally {
      this.reset();
    }
  }

  clearError(): void {
    this.patchState({
      errorMessage: null
    });
  }

  private applySession(
    session: SessionResponseDto
  ): void {

    const user: UserSession | null =
      session.authenticated
        ? {
          email: session.email ?? '',
          roleName: session.roleName,
          providerType:
          session.providerType,
          acceptedTerms:
          session.acceptedTerms
        }
        : null;

    this.patchState({
      authenticated:
      session.authenticated,
      user,
      errorMessage: null
    });
  }


  private reset(): void {
    this.state.set({
      initialized: true,
      loading: false,
      authenticated: false,
      user: null,
      errorMessage: null
    });
  }



  readonly initialized = computed(
    () => this.state().initialized
  );


  private patchState(
    partial:
    Partial<AuthenticationState>
  ): void {

    this.state.update(current => ({
      ...current,
      ...partial
    }));
  }
}
