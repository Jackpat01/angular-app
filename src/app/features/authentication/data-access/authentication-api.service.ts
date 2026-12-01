import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  AcceptTermsOfUseRequestDto,
  HeartbeatResponseDto,
  LoginRequestDto,
  LoginResponseDto,
  SessionResponseDto,
  TermsOfUseResponseDto
} from './authentication.dtos';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationApiService {
  private readonly http = inject(HttpClient);

  private readonly baseUrl = '/api/auth';

  login(
    request: LoginRequestDto
  ): Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>(
      `${this.baseUrl}/login`,
      request
    );
  }

  getTermsOfUse(): Observable<TermsOfUseResponseDto> {
    return this.http.get<TermsOfUseResponseDto>(
      `${this.baseUrl}/terms-of-use`
    );
  }

  acceptTermsOfUse() {
    return this.http.post<void>(
      `${this.baseUrl}/terms-of-use`,
      {}
    );
  }

  getSession(): Observable<SessionResponseDto> {
    return this.http.get<SessionResponseDto>(
      `${this.baseUrl}/session`
    );
  }


  heartbeat(): Observable<void> {
    return this.http.post<void>(
      `${this.baseUrl}/heartbeat`,
      {}
    );
  }


  logout(): Observable<void> {
    return this.http.post<void>(
      `${this.baseUrl}/logout`,
      {}
    );
  }
}
