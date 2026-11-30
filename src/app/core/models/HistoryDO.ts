export interface HistoryDO {
  costReportHistoryId: number;
  eventDate: string | null;
  event: string;
  expectDate: string | null;
  responseDate: string | null;
  userName: string;
  actionItemHtml: string;
  notesItemHtml: string;
  fileName: string | null;
  isActive: boolean;
}

