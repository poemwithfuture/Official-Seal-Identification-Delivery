import { TaskDetail } from "@/types/task";

type SignatureReviewCardProps = {
  detail: TaskDetail;
};

export function SignatureReviewCard({ detail }: SignatureReviewCardProps) {
  const signature = detail.signatureReview;

  return (
    <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-600">
            次级模块
          </p>
          <h2 className="mt-2 text-xl font-semibold text-slate-950">签字识别与推荐</h2>
        </div>
        <span className="rounded-full bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-700">
          {signature.statusLabel}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-[0.9fr_1.1fr] gap-5">
        <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm font-medium text-slate-800">{signature.cropLabel}</p>
          <div className="mt-4 flex h-[170px] items-center justify-center rounded-[22px] border border-dashed border-amber-200 bg-[linear-gradient(180deg,#fffaf0_0%,#ffffff_100%)]">
            <div className="rotate-[-6deg] text-3xl font-semibold tracking-wide text-slate-700/80">
              {signature.detected ? signature.recommendedSigner : "未执行"}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <FieldItem label="签字角色" value={signature.roleLabel} />
            <FieldItem label="OCR 原始结果" value={signature.ocrRawResult} />
          </div>

          <div className="rounded-[22px] border border-slate-200 bg-slate-50 px-4 py-4">
            <p className="text-xs text-slate-400">推荐签署人</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">
              {signature.recommendedSigner}
            </p>
          </div>

          <div className="rounded-[22px] border border-slate-200 bg-white p-5">
            <label className="block text-sm font-medium text-slate-800">
              候选签署人
            </label>
            <select
              defaultValue={signature.confirmedSigner}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
            >
              {signature.candidateSigners.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="text-xs text-slate-400">最终确认签署人</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {signature.confirmedSigner}
              </p>
            </div>
          </div>

          <div className="rounded-[22px] border border-amber-200 bg-amber-50 px-4 py-4 text-sm leading-7 text-amber-700">
            {signature.note}
          </div>
        </div>
      </div>
    </section>
  );
}

function FieldItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-slate-200 bg-slate-50 px-4 py-4">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-medium leading-6 text-slate-800">{value}</p>
    </div>
  );
}
