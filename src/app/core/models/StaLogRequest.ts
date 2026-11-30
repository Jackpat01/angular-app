import {Classification} from './Classification';

export interface StatLogRequest{
  classification: Classification | null;
  providerId: number;
}
