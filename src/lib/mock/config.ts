import { AdminConfig } from "@/types/config";

export const ADMIN_CONFIG: AdminConfig = {
  template: {
    name: "固定模板A",
    version: "V1 Demo",
    description:
      "用于演示固定模板单据的区域定位、印章校验、签字检测和基础字段展示，不支持多模板识别。",
    sealRegion: {
      id: "seal-region",
      label: "印章区域",
      x: 63,
      y: 63,
      width: 21,
      height: 16,
      description: "优先校验区域，必须先于签字模块完成判断。",
    },
    signatureRegion: {
      id: "signature-region",
      label: "签字区域",
      x: 62,
      y: 81,
      width: 23,
      height: 8,
      description: "仅在印章校验通过后执行签字检测与候选推荐。",
    },
    fieldRegions: [
      {
        id: "field-date",
        label: "日期字段",
        x: 12,
        y: 24,
        width: 24,
        height: 7,
        description: "展示单据日期，用于演示基础 OCR 字段抽取。",
      },
      {
        id: "field-doc-no",
        label: "单据编号",
        x: 58,
        y: 24,
        width: 25,
        height: 7,
        description: "展示固定编号字段，便于看板和详情页回显。",
      },
      {
        id: "field-department",
        label: "申请部门",
        x: 12,
        y: 36,
        width: 28,
        height: 7,
        description: "作为签字候选范围缩小和结果展示的辅助字段。",
      },
    ],
  },
  sealRules: {
    whitelistUnits: [
      {
        unitName: "区域销售中心",
        unitLabel: "销售中心公章",
        sampleStatus: "已配置标准样章",
        remark: "常见于合同盖章件，允许轻度残缺后人工确认。",
      },
      {
        unitName: "总部办公室",
        unitLabel: "总部办公室章",
        sampleStatus: "已配置标准样章",
        remark: "识别结果较稳定，用于总部内部审批单据。",
      },
      {
        unitName: "供应链中心",
        unitLabel: "供应链中心业务章",
        sampleStatus: "未配置样章",
        remark: "仅保留白名单文本，用于演示文本识别匹配。",
      },
    ],
    allowManualConfirmForMildDefect: true,
    rejectIfNoSeal: true,
    rejectIfSevereDefectSeal: true,
  },
  signatureRules: {
    roleLabel: "申请人签字",
    regionNote: "V1 仅支持固定签字区域，不做笔迹比对，仅展示 OCR + 候选推荐。",
    candidateGroups: [
      {
        roleName: "区域销售中心申请人",
        candidates: ["李文博", "王立峰", "赵晓宁"],
        defaultRecommended: "李文博",
      },
      {
        roleName: "总部办公室申请人",
        candidates: ["陈思远", "周颖", "徐海辰"],
        defaultRecommended: "周颖",
      },
      {
        roleName: "供应链中心申请人",
        candidates: ["陈思远", "孙晨曦", "高凯"],
        defaultRecommended: "陈思远",
      },
    ],
  },
  gateRules: [
    {
      id: "rule-no-seal",
      name: "未检测到印章时直接拒绝",
      enabled: true,
      description: "若印章区域未识别到有效公章，则文件直接判为不合格。",
      level: "高优先级",
    },
    {
      id: "rule-severe-defect",
      name: "重度残缺章直接拒绝",
      enabled: true,
      description: "当章体严重缺失、模糊或无法唯一识别单位时，不允许继续流转。",
      level: "高优先级",
    },
    {
      id: "rule-mild-defect",
      name: "轻度残缺章允许人工确认",
      enabled: true,
      description: "轻度残缺但仍可识别唯一单位时，允许业务用户在详情页手动确认。",
      level: "普通",
    },
    {
      id: "rule-no-signature",
      name: "未检测到签字时直接拒绝",
      enabled: true,
      description: "印章通过后，若签字区域未检测到签字，则文件直接判为不合格。",
      level: "高优先级",
    },
  ],
};
