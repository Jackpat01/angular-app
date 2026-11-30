import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {FeatureMatchesRoleRequest} from '../models/FeatureMatchesRoleRequest';
import {ApiService} from './api';

@Injectable({
  providedIn: 'root'
})
export class ARUMConfigurationService {
  api = inject(ApiService);

  featureMatchesRole(request: FeatureMatchesRoleRequest): Observable<boolean> {
    return this.api.post('/arumConfig/featureMatchesRole', request as unknown as Record<string, unknown>);
  }
}
