/*
import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot, required } from '@angular/forms/signals';
import {FormsModule} from '@angular/forms';
import {StatLogPayload, StatLogService} from '../../../core/services/stat-log-service';

@Component({
  imports: [FormRoot, FormField, FormsModule],
  selector: 'ohfi-stat-log-modal-component',
  styleUrl: './stat-log-modal-component.css',
  templateUrl: './stat-log-modal-component.html',
})
export class StatLogModalComponent {
  private readonly statLogService = inject(StatLogService);

  isSubmitting = signal(false);

  // 1. Define the underlying signal model
  model = signal<StatLogPayload>({
    title: '',
    notes: '',
    attachment: null,
    beginDate:
  });

  statLogForm = form(this.model, (schema) => {
    required(schema.title, { message: 'Title is required' });
  });


  @Html.Hidden("AuditTypeReplacementName", PortalConfiguration.AuditTypeReplacementName)
  @Html.HiddenFor(m => m.HideDueDateField, new {id = "hdnHideDueDateField"})
  @Html.HiddenFor(m => m.sARUMProviderID)
  @Html.HiddenFor(m => m.sCostReportID)
  sCostReportID;
  providerPrimaryIdentifierType;
  providerPrimaryIentifier;
  providerName;
  providerTypes;


  async onSubmit(): Promise<void> {
    if (this.statLogForm().invalid() || this.isSubmitting()) {
      return;
    }

    this.isSubmitting.set(true);
    try {
      await this.statLogService.saveStatLog(this.model());
      // Handle modal close or success notification here
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
*/
