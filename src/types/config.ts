export type ConfigRegion = {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  description: string;
};

export type AdminConfig = {
  template: {
    name: string;
    version: string;
    description: string;
    sealRegion: ConfigRegion;
    signatureRegion: ConfigRegion;
    fieldRegions: ConfigRegion[];
  };
  sealRules: {
    whitelistUnits: Array<{
      unitName: string;
      unitLabel: string;
      sampleStatus: string;
      remark: string;
    }>;
    allowManualConfirmForMildDefect: boolean;
    rejectIfNoSeal: boolean;
    rejectIfSevereDefectSeal: boolean;
  };
  signatureRules: {
    roleLabel: string;
    regionNote: string;
    candidateGroups: Array<{
      roleName: string;
      candidates: string[];
      defaultRecommended: string;
    }>;
  };
  gateRules: Array<{
    id: string;
    name: string;
    enabled: boolean;
    description: string;
    level: "高优先级" | "普通";
  }>;
};
