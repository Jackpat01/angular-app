export interface LoginRequestDto {
  email: string;
  password: string;
  captchaToken?: string;
}

export interface LoginResponseDto {
  authenticated: boolean;
  requiresTermsAcceptance: boolean;
  validationErrors?: string[];
  message?: string;
  errorMessage?: string;
  redirectUrl?: string;
}

export interface TermsOfUseResponseDto {
  email: string;
  eulaHtml: string;
}

export interface AcceptTermsOfUseRequestDto {
  email: string;
}

export interface SessionResponseDto {
  authenticated: boolean;
  email: string | null;
  roleName: string | null;
  providerType: string | null;
  acceptedTerms: boolean;
}

export interface HeartbeatResponseDto {
  success: boolean;
}
