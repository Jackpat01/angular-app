// authentication.models.ts

export interface UserSession {
  email: string;
  roleName: string | null;
  providerType: string | null;
  acceptedTerms: boolean;
}

export interface AuthenticationState {
  initialized: boolean;
  loading: boolean;
  authenticated: boolean;
  user: UserSession | null;
  errorMessage: string | null;
}
