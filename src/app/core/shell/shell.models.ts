export interface ShellContext {
  application: string;

  username: string;

  roleName: string | null;

  providerType: string | null;

  classificationTerm: string;

  helpDeskEmail: string;

  loginMessage: string[];

  version: string;

  sessionWarningSeconds: number;

  sessionTimeoutSeconds: number;

  features: string[];
}

export const EMPTY_SHELL_CONTEXT: ShellContext = {
  application: 'MSLC Portal',

  username: '',

  roleName: null,

  providerType: null,

  classificationTerm: 'Provider Type',

  helpDeskEmail: '',

  loginMessage: [],

  version: '',

  sessionWarningSeconds: 120,

  sessionTimeoutSeconds: 1800,

  features: []
};

