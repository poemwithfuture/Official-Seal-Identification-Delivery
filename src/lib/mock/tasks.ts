import { TaskListItem } from "@/types/task";

const TASK_LIST: TaskListItem[] = [
  {
    id: "task-20260328-001",
    fileName: "采购申请单_华东制造中心_20260328.pdf",
    uploadTime: "2026-03-28 09:14",
    status: "UPLOADED",
    sealConclusion: "待校验",
    signatureConclusion: "待校验",
    templateName: "固定模板A-采购申请单",
  },
  {
    id: "task-20260328-002",
    fileName: "设备验收单_苏州工厂_20260328.pdf",
    uploadTime: "2026-03-28 09:32",
    status: "VALIDATING",
    sealConclusion: "印章区域识别中",
    signatureConclusion: "等待印章校验通过",
    templateName: "固定模板A-设备验收单",
  },
  {
    id: "task-20260328-003",
    fileName: "付款审批单_供应链中心_20260327.pdf",
    uploadTime: "2026-03-28 10:06",
    status: "UNQUALIFIED",
    sealConclusion: "未检测到有效公章",
    signatureConclusion: "未进入签字校验",
    templateName: "固定模板A-付款审批单",
  },
  {
    id: "task-20260328-004",
    fileName: "合同盖章件_区域销售中心_20260326.pdf",
    uploadTime: "2026-03-28 10:41",
    status: "PENDING_CONFIRMATION",
    sealConclusion: "轻度残缺章，待人工确认",
    signatureConclusion: "已检测到签字，推荐候选人",
    templateName: "固定模板A-合同盖章件",
  },
  {
    id: "task-20260328-005",
    fileName: "报销审批单_华北分公司_20260325.pdf",
    uploadTime: "2026-03-28 11:18",
    status: "CONFIRMED",
    sealConclusion: "合格印章，白名单匹配成功",
    signatureConclusion: "签字已确认：王立峰",
    templateName: "固定模板A-报销审批单",
  },
  {
    id: "task-20260328-006",
    fileName: "物资出库审批单_运营中心_20260324.pdf",
    uploadTime: "2026-03-28 13:07",
    status: "UNQUALIFIED",
    sealConclusion: "重度模糊章，直接判定不合格",
    signatureConclusion: "未进入签字校验",
    templateName: "固定模板A-物资出库审批单",
  },
  {
    id: "task-20260328-007",
    fileName: "项目立项申请单_总部办公室_20260328.pdf",
    uploadTime: "2026-03-28 14:26",
    status: "PENDING_CONFIRMATION",
    sealConclusion: "合格印章，推荐单位：总部办公室",
    signatureConclusion: "签字存在，待确认签署人",
    templateName: "固定模板A-项目立项申请单",
  },
  {
    id: "task-20260328-008",
    fileName: "供应商准入表_质量管理部_20260323.pdf",
    uploadTime: "2026-03-28 15:02",
    status: "CONFIRMED",
    sealConclusion: "合格印章，单位识别稳定",
    signatureConclusion: "签字已确认：赵晓宁",
    templateName: "固定模板A-供应商准入表",
  },
];

export function getTaskList() {
  return TASK_LIST;
}
