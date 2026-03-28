import { STATUS_META } from "@/lib/constants/status";
import { TaskStatus } from "@/types/task";

type StatusBadgeProps = {
  status: TaskStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const meta = STATUS_META[status];

  return (
    <span
      className={`inline-flex min-w-24 items-center justify-center rounded-full px-3 py-1.5 text-xs font-semibold ${meta.className}`}
    >
      {meta.label}
    </span>
  );
}
