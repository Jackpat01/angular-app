import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api';
import {
  CreateStatLogViewModel,
  SaveStatLogRequest,
  StatLogValidationResult,
} from './create-stat-log.model';

@Injectable({
  providedIn: 'root',
})
export class CreateStatLogService {
  private readonly api = inject(ApiService);

  loadViewModel(sARUMProviderID: string, sCostReportID?: string | null): Observable<CreateStatLogViewModel> {
    const params: Record<string, unknown> = { sARUMProviderID };
    if (sCostReportID) {
      params['sCostReportID'] = sCostReportID;
    }
    return this.api.post<CreateStatLogViewModel>('/StatLog/GetStatLogViewModel', params);
  }

  validateStatLog(request: SaveStatLogRequest): Observable<StatLogValidationResult> {
    return this.api.post<StatLogValidationResult>('/StatLog/StatlogValidation', request);
  }

  saveStatLog(request: SaveStatLogRequest): Observable<{ success: boolean; message?: string }> {
    return this.api.post<{ success: boolean; message?: string }>('/StatLog/SaveStatLog', request);
  }

  activateStatLog(sCostReportID: string): Observable<{ success: boolean }> {
    return this.api.post<{ success: boolean }>('/StatLog/ActivateStatLog', { sCostReportID });
  }
}
