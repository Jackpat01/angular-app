import {ARUMProxy_User} from './ARUMProxy_User';
import {Classification} from './Classification';

export interface ProviderRequest {
  classification: Classification | null;
  arumUser: ARUMProxy_User | null;
  featureNameFilter: string;
}
