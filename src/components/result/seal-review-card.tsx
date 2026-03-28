import { TaskDetail } from "@/types/task";

type SealReviewCardProps = {
  detail: TaskDetail;
};

export function SealReviewCard({ detail }: SealReviewCardProps) {
  const seal = detail.sealReview;
  const isRejected = seal.status === "NO_SEAL" || seal.status === "SEVERE_DEFECT";

  return (
    <section className="rounded-[30px] border border-blue-200 bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] p-7 shadow-[0_24px_60px_rgba(29,78,216,0.12)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">
            核心模块
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">印章识别与校验</h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            印章模块是 V1 演示的最高优先级模块，需先于签字判断。
          </p>
        </div>
        <span
          className={`rounded-full px-4 py-2 text-xs font-semibold ${
            isRejected
              ? "bg-red-100 text-red-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {seal.statusLabel}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-[1.1fr_1.35fr] gap-5">
        <div className="rounded-[24px] border border-slate-200 bg-white p-5">
          <p className="text-sm font-medium text-slate-800">{seal.cropLabel}</p>
          <div className="mt-4 flex h-[250px] items-center justify-center rounded-[24px] border border-dashed border-red-200 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.12),transparent_55%),linear-gradient(180deg,#fff7f7_0%,#ffffff_100%)]">
            <div className="flex h-36 w-36 items-center justify-center rounded-full border-[10px] border-red-500/85 text-center text-sm font-semibold leading-6 text-red-700">
              {seal.status === "NO_SEAL" ? "无有效章体" : seal.recommendedUnit}
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-600">{seal.appearanceNote}</p>
        </div>

        <div className="space-y-4">
          <MetricGrid
            items={[
              { label: "印章状态", value: seal.statusLabel },
              { label: "AI 原始识别", value: seal.aiRawResult },
              { label: "识别置信度", value: `${Math.round(seal.confidence * 100)}%` },
              { label: "白名单匹配", value: seal.whitelistResult },
            ]}
          />

          <div className="rounded-[24px] border border-slate-200 bg-white p-5">
            <label className="block text-sm font-medium text-slate-800">
              推荐盖章单位
            </label>
            <input
              readOnly
              value={seal.recommendedUnit}
              className="mt-2 w-full rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-800 outline-none"
            />

            <label className="mt-4 block text-sm font-medium text-slate-800">
              候选单位选择
            </label>
            <select
              defaultValue={seal.confirmedUnit}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
            >
              {seal.candidateUnits.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="text-xs text-slate-400">最终确认单位</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {seal.confirmedUnit}
              </p>
            </div>
          </div>

          <div
            className={`rounded-[24px] px-4 py-4 text-sm leading-7 ${
              isRejected
                ? "border border-red-200 bg-red-50 text-red-700"
                : "border border-amber-200 bg-amber-50 text-amber-700"
            }`}
          >
            {seal.manualReviewHint}
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricGrid({
  items,
}: {
  items: Array<{ label: string; value: string }>;
}) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-[22px] border border-slate-200 bg-white px-4 py-4"
        >
          <p className="text-xs text-slate-400">{item.label}</p>
          <p className="mt-2 text-sm font-medium leading-6 text-slate-800">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}
