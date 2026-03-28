import { TaskDetail } from "@/types/task";

type OcrFieldsCardProps = {
  detail: TaskDetail;
};

export function OcrFieldsCard({ detail }: OcrFieldsCardProps) {
  return (
    <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            辅助信息
          </p>
          <h2 className="mt-2 text-xl font-semibold text-slate-950">基础 OCR 字段</h2>
        </div>
        <span className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-600">
          次要展示模块
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4">
        {detail.ocrFields.map((field) => (
          <div
            key={field.label}
            className="rounded-[22px] border border-slate-200 bg-slate-50 px-4 py-4"
          >
            <p className="text-xs text-slate-400">{field.label}</p>
            <p className="mt-2 text-sm font-medium text-slate-900">{field.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
