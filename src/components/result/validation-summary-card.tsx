import { TaskDetail } from "@/types/task";

type ValidationSummaryCardProps = {
  detail: TaskDetail;
};

export function ValidationSummaryCard({
  detail,
}: ValidationSummaryCardProps) {
  const summary = detail.validationSummary;
  const isRejected = summary.finalConclusion === "UNQUALIFIED";

  return (
    <section
      className={`rounded-[28px] border px-6 py-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)] ${
        isRejected
          ? "border-red-200 bg-[linear-gradient(180deg,#fff5f5_0%,#ffffff_100%)]"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            文件校验摘要
          </p>
          <h2 className="mt-2 text-xl font-semibold text-slate-950">
            {summary.finalConclusionLabel}
          </h2>
        </div>
        <span
          className={`rounded-full px-4 py-2 text-xs font-semibold ${
            isRejected
              ? "bg-red-100 text-red-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {detail.status === "UNQUALIFIED" ? "自动拦截" : "待用户确认"}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <SummaryItem
          label="印章存在性"
          value={summary.sealPresent ? "已检测到印章" : "未检测到印章"}
        />
        <SummaryItem label="印章结论" value={summary.sealConclusion} />
        <SummaryItem
          label="签字存在性"
          value={summary.signaturePresent ? "已检测到签字" : "未检测到签字"}
        />
        <SummaryItem label="签字结论" value={summary.signatureConclusion} />
      </div>

      {summary.rejectReason ? (
        <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-7 text-red-700">
          拒绝原因：{summary.rejectReason}
        </div>
      ) : null}
    </section>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-medium leading-6 text-slate-800">{value}</p>
    </div>
  );
}
