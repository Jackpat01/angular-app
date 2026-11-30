import { Component, computed, effect, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { Router, RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  featherCheckCircle,
  featherZap,
  featherSlash,
  featherUploadCloud,
  featherDownloadCloud,
  featherFlag,
  featherInfo,
  featherCalendar,
  featherUser,
  featherRefreshCw,
  featherMail,
  featherEyeOff,
  featherEye,
  featherCloudOff,
  featherFileMinus
} from '@ng-icons/feather-icons';
import { finalize } from 'rxjs/operators';
import { SessionStorageService } from '../../core/services/session-storage-service';
import { TempDataService } from '../../core/services/temp-data';
import { StatlogARUMConfigurationService } from '../../core/services/statlog-arumconfiguration-service';
import { StatLogConfigurationService } from '../../core/services/StatLogConfigurationService';
import { ProviderService } from '../../core/services/provider-service';
import { HistoryDO } from '../../core/models/HistoryDO';
import { SelectOption } from '../../core/models/SelectItem';
import { ProviderInfo } from '../../core/models/ProviderInfo';
import { ProviderCostReportInformation } from '../../core/models/ProviderCostReportInformation';
import { CreateStatLogComponent } from './create-stat-log/create-stat-log';

@Component({
  selector: 'ohfi-stat-log',
  imports: [
    RouterLink,
    DatePipe,
    ReactiveFormsModule,
    NgIcon,
  ],
  providers: [provideIcons({
    featherCheckCircle,
    featherZap,
    featherSlash,
    featherUploadCloud,
    featherDownloadCloud,
    featherFlag,
    featherInfo,
    featherCalendar,
    featherUser,
    featherRefreshCw,
    featherMail,
    featherEyeOff,
    featherEye,
    featherCloudOff,
    featherFileMinus
  })],
  styleUrl: './stat-log.css',
  templateUrl: './stat-log.html',
})
export class StatLog implements OnInit {
  private readonly session = inject(SessionStorageService);
  private readonly tempData = inject(TempDataService);
  private readonly statlogARUMConfig = inject(StatlogARUMConfigurationService);
  private readonly statLogConfiguration = inject(StatLogConfigurationService);
  private readonly providerService = inject(ProviderService);
  private readonly dialog = inject(MatDialog);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  protected readonly message = signal<string | null>(null);
  protected readonly successMessageAttachmentUpload = signal<string | null>(null);
  protected readonly customizeHeaderText = signal<string | null>(null);
  protected readonly isActive = signal<boolean>(true);
  protected readonly readOnly = signal<boolean>(false);

  protected readonly selectedProvider = signal<ProviderInfo | null>(null);
  protected readonly selectedCostReport = signal<ProviderCostReportInformation | null>(null);
  protected readonly sCostReportID = signal<string | null>(null);
  protected readonly sProviderID = computed(() => {
    const p = this.selectedProvider();
    return p ? String(p.arumProviderId) : null;
  });
  protected readonly beginningOfPeriod = computed(() => this.selectedCostReport()?.beginDate ?? null);

  protected readonly allProviders = signal<ProviderInfo[]>([]);
  protected readonly costReports = signal<ProviderCostReportInformation[]>([]);
  protected readonly providerSearchText = signal<string>('');
  protected readonly showProviderDropdown = signal<boolean>(false);
  protected readonly filteredProviders = computed(() => {
    const text = this.providerSearchText().toLowerCase();
    if (!text) return this.allProviders();
    return this.allProviders().filter(p =>
      p.name.toLowerCase().includes(text) ||
      p.number.toLowerCase().includes(text) ||
      p.concatProviderNameAndNumber.toLowerCase().includes(text)
    );
  });

  protected readonly history = signal<HistoryDO[]>([]);
  protected readonly interactiveEvents = signal<SelectOption[]>([]);
  protected readonly isLoadingHistory = signal<boolean>(false);

  protected readonly hideLegend = signal<boolean>(localStorage.getItem('hideLegend') === 'true');

  protected readonly isProviderConsultant = this.session.isProviderConsultant;
  protected readonly isPHIControlsEnabled = signal<boolean>(false);
  protected readonly isNAEnabled = signal<boolean>(false);
  protected readonly canSendStatLogEmailFlag = signal<boolean>(false);
  protected readonly canCreateStatLogFlag = signal<boolean>(false);
  protected readonly canHideFlag = signal<boolean>(false);
  protected readonly canAccessDueDateUpdate = signal<boolean>(false);
  protected readonly showEffectiveDateFlag = signal<boolean>(false);

  protected form = this.fb.group({
    providerSearch: [''],
    costReport: [''],
    interactiveEvent: [''],
  });

  constructor() {
    effect(() => {
      localStorage.setItem('hideLegend', String(this.hideLegend()));
    });
  }

  ngOnInit(): void {
    const msgData = this.tempData.consume('Message');
    if (msgData) {
      this.message.set(String(msgData['value'] ?? msgData));
    }

    this.statLogConfiguration.isPHIControlsEnabled.subscribe(v => this.isPHIControlsEnabled.set(v));
    this.statLogConfiguration.isNAEnabled.subscribe(v => this.isNAEnabled.set(v));
    this.statLogConfiguration.canSendStatLogEmail(this.session.ARUMUser).subscribe(v => this.canSendStatLogEmailFlag.set(v));
    this.statLogConfiguration.canCreateStatLog(this.session.userRoles).subscribe(v => this.canCreateStatLogFlag.set(v));
    this.statLogConfiguration.canHide(this.session.userRoles).subscribe(v => this.canHideFlag.set(v));
    this.statlogARUMConfig.ShowEffectiveDate(this.session.classification).subscribe(v => this.showEffectiveDateFlag.set(v));
    this.session.canAccessFeature('DueDateUpdate:Access').subscribe(v => this.canAccessDueDateUpdate.set(v));

    const providerRequest = {
      classification: this.session.classification,
      arumUser: this.session.ARUMUser,
      featureNameFilter: '',
    };
    this.providerService.getAllARUMProviderInfoByARUMUserID(providerRequest).subscribe(providers => {
      this.allProviders.set(providers);
    });

    this.form.get('providerSearch')!.valueChanges.subscribe(val => {
      this.providerSearchText.set(val ?? '');
    });

    this.form.get('costReport')!.valueChanges.subscribe(val => {
      if (!val) {
        this.sCostReportID.set(null);
        this.selectedCostReport.set(null);
        this.history.set([]);
        this.interactiveEvents.set([]);
        return;
      }
      this.sCostReportID.set(val);
      const cr = this.costReports().find(c => String(c.costReportID) === val) ?? null;
      this.selectedCostReport.set(cr);
      this.isActive.set(cr?.isActive ?? true);
      this.loadHistory(val);
      this.loadInteractiveEvents(val);
    });
  }

  protected onProviderSelected(provider: ProviderInfo): void {
    this.selectedProvider.set(provider);
    this.form.get('providerSearch')!.setValue(provider.concatProviderNameAndNumber, { emitEvent: false });
    this.providerSearchText.set('');
    this.showProviderDropdown.set(false);

    const statLogRequest = {
      classification: this.session.classification,
      providerId: provider.arumProviderId,
    };
    this.providerService.getStatLogs(statLogRequest).subscribe(reports => {
      this.costReports.set(reports);
      this.form.get('costReport')!.setValue('');
    });
  }

  protected toggleLegend(): void {
    this.hideLegend.set(!this.hideLegend());
  }

  protected refreshHistory(): void {
    const id = this.sCostReportID();
    if (id) {
      this.loadHistory(id);
    }
  }

  protected openCreateStatLogModal(): void {
    if (this.readOnly()) return;
    const providerID = this.sProviderID();
    if (!providerID) return;

    const ref = this.dialog.open(CreateStatLogComponent, {
      data: { sARUMProviderID: providerID, sCostReportID: null },
    });
    ref.afterClosed().subscribe((result: { saved: boolean } | undefined) => {
      if (result?.saved) {
        this.refreshHistory();
      }
    });
  }

  protected openEditStatLogModal(): void {
    if (this.readOnly()) return;
    const providerID = this.sProviderID();
    const costReportID = this.sCostReportID();
    if (!providerID || !costReportID) return;

    const ref = this.dialog.open(CreateStatLogComponent, {
      data: { sARUMProviderID: providerID, sCostReportID: costReportID },
    });
    ref.afterClosed().subscribe((result: { saved: boolean } | undefined) => {
      if (result?.saved) {
        this.refreshHistory();
      }
    });
  }

  protected openDownloadModal(): void {}

  protected openSendEmailModal(): void {}

  protected openAddEventModal(): void {}

  private loadHistory(sCostReportID: string): void {
    this.isLoadingHistory.set(true);
    this.providerService.getHistory(sCostReportID)
      .pipe(finalize(() => this.isLoadingHistory.set(false)))
      .subscribe(h => this.history.set(h));
  }

  private loadInteractiveEvents(sCostReportID: string): void {
    this.providerService.getInteractiveEvents(sCostReportID)
      .subscribe(events => this.interactiveEvents.set(events));
  }
}

