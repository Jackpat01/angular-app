// noinspection AngularSelectorlessComponentCandidate

import {Component, computed, effect, inject, input, OnInit,  signal, WritableSignal} from '@angular/core';
import {TempDataService} from '../../core/services/temp-data';
import {Router, RouterLink} from '@angular/router';
import {DatePipe, NgOptimizedImage} from '@angular/common';
import {MatDialog} from '@angular/material/dialog';
import {ReactiveFormsModule} from '@angular/forms';
import {NgIcon, provideIcons} from '@ng-icons/core';
// noinspection AngularSelectorlessComponentCandidate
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
import {SelectOption} from '../../core/models/SelectItem';
import {StatlogARUMConfigurationService} from '../../core/services/statlog-arumconfiguration-service';
import {Classification} from '../../core/models/Classification';
import {ARUMProxy_User} from '../../core/models/ARUMProxy_User';
import {StatLogConfigurationService} from '../../core/services/StatLogConfigurationService';
import {SessionStorageService} from '../../core/services/session-storage-service';
import {HistoryDO} from '../../core/models/HistoryDO';
import {ModalService} from '../../core/services/modal-service';
//import {StatLogModalComponent} from './stat-log-modal-component/stat-log-modal-component';

@Component({
  imports: [
    RouterLink,
    DatePipe,
    NgOptimizedImage,
    ReactiveFormsModule,
    NgIcon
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
  selector: 'ohfi-stat-log',
  styleUrl: './stat-log.css',
  templateUrl: './stat-log.html',
})
export class StatLog implements OnInit {
  private session = inject(SessionStorageService);
  private tempData = inject(TempDataService);
  private statlogARUMConfig = inject(StatlogARUMConfigurationService);
  private statLogConfiguration = inject(StatLogConfigurationService);

  protected message = signal<string | null>(null);
  protected successMessageAttachmentUpload = signal<string | null>(null);
  protected customizeHeaderText = signal<string | null>(null);
  protected customizeBeginDateText = signal<string | null>(null);
  protected customizeEndDateText = signal<string | null>(null);
  protected beginningOfPeriod = signal<Date | null>(null);
  protected isActive = signal<boolean>(true);
  private readonly dialog = inject(MatDialog);
  protected sProviderID = input.required<string>();
  protected readOnly = input<boolean>(false);
  protected sCostReportID = signal<string | null>(null);
  protected myCostReportHistory = signal<HistoryDO[]>([]);
  protected myInteractiveEvents = signal<SelectOption []>([]);
  protected myCostReportsEndDateConcatAuditTypeDesc = signal<SelectOption []>([]);
  protected hideLegend = signal<boolean>(localStorage.getItem('hideLegend') === 'true');
  private canAccessDueDateUpdateSignal = signal<boolean>(false);
  private classificationSignal = signal<Classification | null>(null);
  private userSignal = signal<ARUMProxy_User | null>(null);
  private router = inject(Router);
  private readonly modalService = inject(ModalService);

  FILE_DOWNLOAD_COOKIE_NAME: string = "fileDownload";

  private featureAccessMap = new Map<string, WritableSignal<boolean>>([
    ['DueDateUpdate:Access', this.canAccessDueDateUpdateSignal],

  ]);

  get classification(): Classification | null {
    return this.classificationSignal();
  }

  get user(): ARUMProxy_User | null {
    return this.userSignal();
  }

  get canAccessDueDateUpdate(): boolean {
    return this.canAccessDueDateUpdateSignal();
  }

  get isProviderConsultant() {
    return this.session.isProviderConsultant
  }

  get isPHIControlsEnabled() {
    return this.statLogConfiguration.isPHIControlsEnabled
  }

  get isNAEnabled() {
    return this.statLogConfiguration.isNAEnabled
  }

  get canSendStatLogEmail() {
    return this.statLogConfiguration.canSendStatLogEmail(this.session.ARUMUser)
  }

  get canCreateStatLog() {
    return this.statLogConfiguration.canCreateStatLog(this.session.userRoles)
  }

  get showEffectiveDate() {
    return this.statlogARUMConfig.ShowEffectiveDate(this.session.classification)
  }

  constructor() {
    effect(() => {
      localStorage.setItem('hideLegend', String(this.hideLegend()));
    });
  }

  ngOnInit(): void {
  }
  openEditStatLogModal():void{
    if (this.readOnly()) return;

/*
    this.modalService.open(StatLogModalComponent, {
      size: 'medium',
      data: { sCostReportID: this.sCostReportID() },
    });
*/
  }

  openCreateStatLogModal(): void {
    if (this.readOnly()) return;

/*
    this.modalService.open(StatLogModalComponent, {
      size: 'medium',
      data: {sArumProviderID: this.sProviderID()}
    });
*/
  }

  protected toggleLegend() {

  }

  protected openDownloadModal() {

  }

  protected openSendEmailModal() {

  }
}
