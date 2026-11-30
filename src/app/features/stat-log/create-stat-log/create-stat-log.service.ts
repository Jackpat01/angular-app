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

  /**
   * Loads the view model for creating or editing a stat log.
   * Corresponds to the MVC GET action that returns EditStatLogViewModel.
   */
  loadViewModel(sARUMProviderID: string, sCostReportID?: string | null): Observable<CreateStatLogViewModel> {
    const params: Record<string, unknown> = { sARUMProviderID };
    if (sCostReportID) {
      params['sCostReportID'] = sCostReportID;
    }
    return this.api.post<CreateStatLogViewModel>('/StatLog/GetStatLogViewModel', params);
  }

  /**
   * Validates the stat log entry before saving.
   * Corresponds to StatlogValidation action on StatLog controller.
   */
  validateStatLog(request: SaveStatLogRequest): Observable<StatLogValidationResult> {
    return this.api.post<StatLogValidationResult>(
      '/StatLog/StatlogValidation',
      request as unknown as Record<string, unknown>
    );
  }

  /**
   * Saves a new or updated stat log entry.
   * Corresponds to SaveStatLog POST action.
   */
  saveStatLog(request: SaveStatLogRequest): Observable<{ success: boolean; message?: string }> {
    return this.api.post<{ success: boolean; message?: string }>(
      '/StatLog/SaveStatLog',
      request as unknown as Record<string, unknown>
    );
  }

  /**
   * Reactivates a previously hidden stat log.
   * Corresponds to the "Show Stat Log" / activate button action.
   */
  activateStatLog(sCostReportID: string): Observable<{ success: boolean }> {
    return this.api.post<{ success: boolean }>('/StatLog/ActivateStatLog', { sCostReportID });
  }
}
