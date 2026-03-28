import Link from "next/link";
import { TaskStatusFilter } from "@/types/task";

type FilterChipProps = {
  label: string;
  value: TaskStatusFilter;
  isActive: boolean;
  keyword: string;
};

export function FilterChip({
  label,
  value,
  isActive,
  keyword,
}: FilterChipProps) {
  const href = keyword
    ? `/tasks?status=${value}&keyword=${encodeURIComponent(keyword)}`
    : `/tasks?status=${value}`;

  return (
    <Link
      href={href}
      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
        isActive
          ? "bg-blue-700 text-white shadow-lg shadow-blue-900/10"
          : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
      }`}
    >
      {label}
    </Link>
  );
}
