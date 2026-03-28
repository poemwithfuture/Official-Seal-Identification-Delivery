import { TaskStatus, TaskStatusFilter } from "@/types/task";

export const STATUS_META: Record<
  TaskStatus,
  {
    label: string;
    className: string;
  }
> = {
  UPLOADED: {
    label: "已上传",
    className: "bg-slate-100 text-slate-700",
  },
  VALIDATING: {
    label: "校验中",
    className: "bg-blue-50 text-blue-700",
  },
  UNQUALIFIED: {
    label: "不合格",
    className: "bg-red-50 text-red-700",
  },
  PENDING_CONFIRMATION: {
    label: "待确认",
    className: "bg-amber-50 text-amber-700",
  },
  CONFIRMED: {
    label: "已确认",
    className: "bg-emerald-50 text-emerald-700",
  },
};

export const STATUS_FILTER_OPTIONS: Array<{
  label: string;
  value: TaskStatusFilter;
}> = [
  { label: "全部", value: "ALL" },
  { label: "已上传", value: "UPLOADED" },
  { label: "校验中", value: "VALIDATING" },
  { label: "不合格", value: "UNQUALIFIED" },
  { label: "待确认", value: "PENDING_CONFIRMATION" },
  { label: "已确认", value: "CONFIRMED" },
];
