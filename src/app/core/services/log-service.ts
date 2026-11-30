import {inject, Injectable} from '@angular/core';
import {ApiService} from './api';
import {LogPackage3, LogPackage4, LogPackage5} from '../models/LogPackage';

@Injectable({
  providedIn: 'root'
})
export class LogService {
  api = inject(ApiService);

  information3<T0, T1, T2>(log: LogPackage3<T0, T1, T2>) {
    this.api.post('/log/information3', log as unknown as Record<string, unknown>);
  }

  information4<T0, T1, T2, T3>(log: LogPackage4<T0, T1, T2, T3>) {
    this.api.post('/log/information4', log as unknown as Record<string, unknown>);
  }

  information5<T0, T1, T2, T3, T4>(log: LogPackage5<T0, T1, T2, T3, T4>) {
    this.api.post('/log/information5', log as unknown as Record<string, unknown>);
  }
}
