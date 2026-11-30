import {inject, Injectable} from '@angular/core';
import {Classification} from '../models/Classification';
import {ApiService} from './api';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StatlogARUMConfigurationService {
  private api = inject(ApiService);

  enableFullStatLogControllerLogging(classification: Classification | null): Observable<boolean> {
    return this.api.post('/statLogARUMConfig/enableFullStatLogControllerLogging', { classification });
  }

  ShowEffectiveDate(classification: Classification | null): Observable<boolean> {
    return this.api.post('/statLogARUMConfig/showEffectiveDate', { classification });
  }
}
