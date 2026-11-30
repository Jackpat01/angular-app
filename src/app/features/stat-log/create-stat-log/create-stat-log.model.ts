export interface ProviderTypeOption {
  provType1: string;
  name: string;
}

export interface AuditTypeOption {
  auditType: string;
  name: string;
}

export interface CreateStatLogViewModel {
  hideDueDateField: boolean;
  sARUMProviderID: string;
  sCostReportID: string | null;
  providerPrimaryIdentifierType: string | null;
  providerPrimaryIdentifier: string;
  providerName: string;
  providerTypes: ProviderTypeOption[];
  providerType: string | null;
  auditTypes: AuditTypeOption[];
  auditType: string | null;
  notes: string;
  beginDate: string | null;
  endDate: string | null;
  dueDate: string | null;
  isActive: boolean;
  canHide: boolean;
}

export interface SaveStatLogRequest {
  auditTypeReplacementName: string;
  hideDueDateField: boolean;
  sARUMProviderID: string;
  sCostReportID: string | null;
  providerType: string | null;
  auditType: string | null;
  notes: string;
  beginDate: string | null;
  endDate: string | null;
  dueDate: string | null;
  command: 'Deactivate' | null;
}

export interface StatLogValidationResult {
  isValid: boolean;
  hasWarnings: boolean;
  warnings: string[];
  errors: string[];
}

export interface CreateStatLogDialogData {
  sARUMProviderID: string;
  sCostReportID?: string | null;
}
