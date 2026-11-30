import {inject, Injectable} from '@angular/core';
import {Classification} from '../models/Classification';
import {Observable} from 'rxjs';
import {ApiService} from './api';
import {ProviderInfo} from '../models/ProviderInfo';
import {ProviderRequest} from '../models/ProviderRequest';
import {StatLogRequest} from '../models/StaLogRequest';
import {ProviderCostReportInformation} from '../models/ProviderCostReportInformation';
import {HistoryDO} from '../models/HistoryDO';
import {SelectOption} from '../models/SelectItem';

@Injectable({
  providedIn: 'root'
})


export class ProviderService {
  private api = inject(ApiService);

  getPrimaryIdentifierDisplayName(classification: Classification | null): Observable<string> {
    return this.api.post('/provider/getPrimaryIdentifierDisplayName', { classification })
  }

  getAllARUMProviderInfoByARUMUserID(request: ProviderRequest): Observable<ProviderInfo[]> {
    return this.api.post('/provider/getAllARUMProviderInfoByARUMUserID', request)
  }

  getStatLogs(request: StatLogRequest): Observable<ProviderCostReportInformation[]> {
    return this.api.post('/provider/getStatLogs', request)
  }

  getHistory(sCostReportID: string): Observable<HistoryDO[]> {
    return this.api.post('/statLog/getHistory', { sCostReportID });
  }

  getInteractiveEvents(sCostReportID: string): Observable<SelectOption[]> {
    return this.api.post('/statLog/getInteractiveEvents', { sCostReportID });
  }
}
