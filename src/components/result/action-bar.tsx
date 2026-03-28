import { TaskDetail } from "@/types/task";

type ActionBarProps = {
  detail: TaskDetail;
};

export function ActionBar({ detail }: ActionBarProps) {
  const isRejected = detail.validationSummary.finalConclusion === "UNQUALIFIED";

  return (
    <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
      <div className="flex items-center justify-between gap-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">结果处理操作</h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            当前为前端演示页面，按钮用于展示确认流程，不接真实后端写入。
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            保存当前确认
          </button>
          <button
            type="button"
            className={`rounded-2xl px-5 py-3 text-sm font-semibold text-white transition ${
              isRejected
                ? "bg-slate-400 hover:bg-slate-500"
                : "bg-blue-700 hover:bg-blue-800"
            }`}
          >
            确认结果
          </button>
          <button
            type="button"
            className="rounded-2xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            拒绝文件
          </button>
        </div>
      </div>
    </section>
  );
}
