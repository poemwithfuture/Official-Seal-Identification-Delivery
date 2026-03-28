export type TaskStatus =
  | "UPLOADED"
  | "VALIDATING"
  | "UNQUALIFIED"
  | "PENDING_CONFIRMATION"
  | "CONFIRMED";

export type TaskStatusFilter = TaskStatus | "ALL";

export type TaskListItem = {
  id: string;
  fileName: string;
  uploadTime: string;
  status: TaskStatus;
  sealConclusion: string;
  signatureConclusion: string;
  templateName: string;
};

export type RegionType = "seal" | "signature" | "field";

export type RectRegion = {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: RegionType;
};

export type SealReviewStatus =
  | "NO_SEAL"
  | "SEVERE_DEFECT"
  | "MILD_DEFECT"
  | "QUALIFIED";

export type FileConclusion = "QUALIFIED" | "UNQUALIFIED" | "PENDING_CONFIRMATION";

export type TaskDetail = {
  id: string;
  fileName: string;
  uploadTime: string;
  status: TaskStatus;
  templateName: string;
  documentTitle: string;
  validationSummary: {
    sealPresent: boolean;
    sealConclusion: string;
    signaturePresent: boolean;
    signatureConclusion: string;
    finalConclusion: FileConclusion;
    finalConclusionLabel: string;
    rejectReason?: string;
  };
  preview: {
    documentCode: string;
    department: string;
    applicant: string;
    amount: string;
    regions: RectRegion[];
  };
  sealReview: {
    status: SealReviewStatus;
    statusLabel: string;
    cropLabel: string;
    appearanceNote: string;
    aiRawResult: string;
    confidence: number;
    whitelistResult: string;
    recommendedUnit: string;
    candidateUnits: string[];
    confirmedUnit: string;
    manualReviewHint: string;
  };
  signatureReview: {
    detected: boolean;
    statusLabel: string;
    cropLabel: string;
    ocrRawResult: string;
    recommendedSigner: string;
    candidateSigners: string[];
    confirmedSigner: string;
    roleLabel: string;
    note: string;
  };
  ocrFields: Array<{
    label: string;
    value: string;
  }>;
};
