import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface StatLogPayload {
  title: string;
  notes: string;
  attachment: File | null;
  beginDate:Date;
  endDate:Date;
  dueDate:Date;
}

@Service()
export class StatLogService {
  private readonly http = inject(HttpClient);
  // Maps to your MVC Controller/Action ("StatLog" / "SaveStatLog")
  private readonly apiUrl = '/StatLog/SaveStatLog';

  saveStatLog(payload: StatLogPayload): Promise<unknown> {
    const formData = new FormData();
    formData.append('title', payload.title);
    formData.append('notes', payload.notes);

    if (payload.attachment) {
      formData.append('attachment', payload.attachment, payload.attachment.name);
    }

    // Do NOT manually set 'Content-Type': 'multipart/form-data';
    // the browser Fetch backend sets it automatically with the required boundary.
    return firstValueFrom(this.http.post(this.apiUrl, formData));
  }
}
