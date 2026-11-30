import {
  Component,
  computed,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { finalize } from 'rxjs/operators';
import { CreateStatLogService } from './create-stat-log.service';
import { PortalConfigService } from '../../../core/services/portal-config';
import {
  AuditTypeOption,
  CreateStatLogDialogData,
  CreateStatLogViewModel,
  ProviderTypeOption,
  SaveStatLogRequest,
} from './create-stat-log.model';

@Component({
  selector: 'ohfi-create-stat-log',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-stat-log.html',
  styleUrl: './create-stat-log.css',
})
export class CreateStatLogComponent implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<CreateStatLogComponent>);
  readonly data = inject(MAT_DIALOG_DATA) as CreateStatLogDialogData;
  private readonly fb = inject(FormBuilder);
  private readonly createStatLogService = inject(CreateStatLogService);
  private readonly portalConfigService = inject(PortalConfigService);

  protected readonly isLoading = signal(true);
  protected readonly isSaving = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly warnings = signal<string[]>([]);
  protected readonly showSaveWithWarnings = signal(false);
  protected readonly viewModel = signal<CreateStatLogViewModel | null>(null);

  protected readonly isEditMode = computed(() => !!this.data.sCostReportID);
  protected readonly auditTypeLabel = computed(
    () => this.portalConfigService.getAuditTypeReplacementName()
  );

  protected form!: FormGroup;

  ngOnInit(): void {
    this.form = this.fb.group({
      providerType: [null as string | null],
      auditType: [null as string | null, Validators.required],
      notes: ['', Validators.maxLength(1000)],
      beginDate: [''],
      endDate: [''],
      dueDate: [''],
    });

    this.createStatLogService
      .loadViewModel(this.data.sARUMProviderID, this.data.sCostReportID)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (vm) => {
          this.viewModel.set(vm);
          this.patchForm(vm);
          if (vm.providerTypes.length === 1) {
            this.form.get('providerType')?.setValue(vm.providerTypes[0].provType1);
          }
        },
        error: () => {
          this.errorMessage.set('Failed to load stat log data. Please try again.');
        },
      });
  }

  protected get providerTypes(): ProviderTypeOption[] {
    return this.viewModel()?.providerTypes ?? [];
  }

  protected get auditTypes(): AuditTypeOption[] {
    return this.viewModel()?.auditTypes ?? [];
  }

  protected get hideDueDateField(): boolean {
    return this.viewModel()?.hideDueDateField ?? false;
  }

  protected get isActive(): boolean {
    return this.viewModel()?.isActive ?? true;
  }

  protected get canHide(): boolean {
    return this.viewModel()?.canHide ?? false;
  }

  protected get providerPrimaryIdentifierType(): string | null {
    return this.viewModel()?.providerPrimaryIdentifierType ?? null;
  }

  protected get providerPrimaryIentifier(): string {
    return this.viewModel()?.providerPrimaryIentifier ?? '';
  }

  protected get providerName(): string {
    return this.viewModel()?.providerName ?? '';
  }

  protected onSave(): void {
    if (this.form.invalid || this.isSaving()) return;

    this.errorMessage.set(null);
    this.warnings.set([]);
    this.isSaving.set(true);

    const request = this.buildRequest(null);

    this.createStatLogService
      .validateStatLog(request)
      .subscribe({
        next: (result) => {
          if (result.errors?.length) {
            this.errorMessage.set(result.errors.join(' '));
            this.isSaving.set(false);
          } else if (result.hasWarnings && result.warnings?.length) {
            this.warnings.set(result.warnings);
            this.showSaveWithWarnings.set(true);
            this.isSaving.set(false);
          } else {
            this.submitSave(request);
          }
        },
        error: () => {
          this.errorMessage.set('Validation failed. Please try again.');
          this.isSaving.set(false);
        },
      });
  }

  protected onSaveWithWarnings(): void {
    if (this.form.invalid || this.isSaving()) return;
    this.submitSave(this.buildRequest(null));
  }

  protected onDeactivate(): void {
    if (this.isSaving()) return;
    this.submitSave(this.buildRequest('Deactivate'));
  }

  protected onActivate(): void {
    const sCostReportID = this.data.sCostReportID;
    if (!sCostReportID || this.isSaving()) return;

    this.isSaving.set(true);
    this.errorMessage.set(null);

    this.createStatLogService
      .activateStatLog(sCostReportID)
      .pipe(finalize(() => this.isSaving.set(false)))
      .subscribe({
        next: () => this.dialogRef.close({ saved: true }),
        error: () => this.errorMessage.set('Failed to activate stat log. Please try again.'),
      });
  }

  protected onClose(): void {
    this.dialogRef.close({ saved: false });
  }

  private patchForm(vm: CreateStatLogViewModel): void {
    this.form.patchValue({
      providerType: vm.providerType,
      auditType: vm.auditType,
      notes: vm.notes,
      beginDate: vm.beginDate ?? '',
      endDate: vm.endDate ?? '',
      dueDate: vm.dueDate ?? '',
    });
  }

  private buildRequest(command: 'Deactivate' | null): SaveStatLogRequest {
    const vm = this.viewModel();
    return {
      auditTypeReplacementName: this.auditTypeLabel(),
      hideDueDateField: vm?.hideDueDateField ?? false,
      sARUMProviderID: this.data.sARUMProviderID,
      sCostReportID: this.data.sCostReportID ?? null,
      providerType: this.form.value.providerType as string | null,
      auditType: this.form.value.auditType as string | null,
      notes: this.form.value.notes as string,
      beginDate: this.form.value.beginDate as string | null,
      endDate: this.form.value.endDate as string | null,
      dueDate: this.form.value.dueDate as string | null,
      command,
    };
  }

  private submitSave(request: SaveStatLogRequest): void {
    this.isSaving.set(true);
    this.createStatLogService
      .saveStatLog(request)
      .pipe(finalize(() => this.isSaving.set(false)))
      .subscribe({
        next: (result) => {
          if (result.success) {
            this.dialogRef.close({ saved: true });
          } else {
            this.errorMessage.set(result.message ?? 'An error occurred while saving.');
          }
        },
        error: () => this.errorMessage.set('Failed to save stat log. Please try again.'),
      });
  }
}
