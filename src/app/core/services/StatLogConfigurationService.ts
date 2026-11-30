import {inject, Injectable} from '@angular/core';
import {ARUMProxy_User} from '../models/ARUMProxy_User';
import {ARUMRole} from '../models/ARUMRole';
import {ApiService} from './api';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StatLogConfigurationService {
  api = inject(ApiService);

  get isPHIControlsEnabled(): Observable<boolean> {
    return this.api.get('/statLogConfig/isPHIControlsEnabled');
  }

  get isNAEnabled(): Observable<boolean> {
    return this.api.get('/statLogConfig/isNAEnabled');
  }

  canSendStatLogEmail(user: ARUMProxy_User | null): Observable<boolean> {
    return this.api.post('/statLogConfig/canSendStatLogEmail', user as unknown as Record<string, unknown>);
  }

  canCreateStatLog(roles: ARUMRole[]): Observable<boolean> {
    return this.api.post('/statLogConfig/canCreateStatLog', roles as unknown as Record<string, unknown>);
  }

  canHide(roles: ARUMRole[]): Observable<boolean> {
    return this.api.post('/statLogConfig/canHide', roles as unknown as Record<string, unknown>);
  }

  get eventIDForNA(): Observable<number> {
    return this.api.get('/statLogConfig/eventIDForNA');
  }
}
