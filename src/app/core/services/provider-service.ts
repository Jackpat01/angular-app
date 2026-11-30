import {inject, Injectable} from '@angular/core';
import {Classification} from '../models/Classification';
import {Observable} from 'rxjs';
import {ApiService} from './api';
import {ProviderInfo} from '../models/ProviderInfo';
import {ProviderRequest} from '../models/ProviderRequest';
import {StatLogRequest} from '../models/StaLogRequest';
import {ProviderCostReportInformation} from '../models/ProviderCostReportInformation';

@Injectable({
  providedIn: 'root'
})


export class ProviderService {
  private api = inject(ApiService);

  getPrimaryIdentifierDisplayName(classification: Classification | null): Observable<string> {
    return this.api.post('/provider/getPrimaryIdentifierDisplayName', classification as unknown as Record<string, unknown>)
  }

  getAllARUMProviderInfoByARUMUserID(request: ProviderRequest): Observable<ProviderInfo[]> {
    return this.api.post('/provider/getAllARUMProviderInfoByARUMUserID', request as unknown as Record<string, unknown>)
  }

  getStatLogs(request: StatLogRequest): Observable<ProviderCostReportInformation[]> {
    return this.api.post('/provider/getStatLogs', request as unknown as Record<string, unknown>)
  }
}
