import {Classification} from './Classification';

export interface FeatureMatchesRoleRequest {
  classification:Classification|null;
  featureMnemonic:string;
  userRole:string
}
