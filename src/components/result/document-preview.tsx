import { RectRegion, TaskDetail } from "@/types/task";

type DocumentPreviewProps = {
  detail: TaskDetail;
};

const REGION_STYLE: Record<
  RectRegion["type"],
  {
    frameClassName: string;
    labelClassName: string;
  }
> = {
  seal: {
    frameClassName: "border-red-500 bg-red-500/8 shadow-[0_0_0_4px_rgba(239,68,68,0.08)]",
    labelClassName: "bg-red-600 text-white",
  },
  signature: {
    frameClassName:
      "border-amber-500 bg-amber-400/10 shadow-[0_0_0_4px_rgba(245,158,11,0.08)]",
    labelClassName: "bg-amber-500 text-white",
  },
  field: {
    frameClassName:
      "border-blue-500 bg-blue-500/8 shadow-[0_0_0_4px_rgba(59,130,246,0.08)]",
    labelClassName: "bg-blue-600 text-white",
  },
};

export function DocumentPreview({ detail }: DocumentPreviewProps) {
  return (
    <section className="panel-card rounded-[28px] p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">文档预览</h2>
          <p className="mt-1 text-sm text-slate-500">
            固定模板示意图，已高亮印章区、签字区和基础字段区。
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <LegendDot className="bg-red-500" label="印章区域" />
          <LegendDot className="bg-amber-500" label="签字区域" />
          <LegendDot className="bg-blue-500" label="基础字段" />
        </div>
      </div>

      <div className="soft-panel rounded-[26px] p-6">
        <div className="mx-auto w-[620px] rounded-[26px] border border-slate-200 bg-white px-12 py-10 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-blue-700">
                固定模板单据
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-slate-950">
                {detail.documentTitle}
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-slate-700">
              <InfoLine label="单据编号" value={detail.preview.documentCode} />
              <InfoLine label="申请部门" value={detail.preview.department} />
              <InfoLine label="申请人" value={detail.preview.applicant} />
              <InfoLine label="金额" value={detail.preview.amount} />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="font-medium text-slate-800">正文区域</span>
                <span className="text-slate-400">固定模板区域定位示意</span>
              </div>
              <div className="space-y-2 text-xs leading-6 text-slate-500">
                <p>1. 本单据为固定模板文档，系统按已配置区域进行定位和校验。</p>
                <p>2. 先检查印章区域，再检查签字区域，最后展示基础 OCR 字段。</p>
                <p>3. 演示页不接真实模型，仅用 Mock 结果展示业务流程。</p>
              </div>
            </div>

            <div className="relative h-[520px] rounded-[24px] border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)]">
              <div className="absolute inset-x-8 top-8 h-10 rounded-xl border border-slate-200 bg-slate-50" />
              <div className="absolute inset-x-8 top-24 h-24 rounded-2xl border border-slate-200 bg-slate-50" />
              <div className="absolute left-8 right-44 top-58 h-16 rounded-2xl border border-slate-200 bg-slate-50" />
              <div className="absolute inset-x-8 bottom-24 h-24 rounded-2xl border border-slate-200 bg-slate-50" />

              {detail.preview.regions.map((region) => {
                const style = REGION_STYLE[region.type];
                return (
                  <div
                    key={region.id}
                    className={`absolute rounded-2xl border-2 ${style.frameClassName}`}
                    style={{
                      left: `${region.x}%`,
                      top: `${region.y}%`,
                      width: `${region.width}%`,
                      height: `${region.height}%`,
                    }}
                  >
                    <span
                      className={`absolute -top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-semibold ${style.labelClassName}`}
                    >
                      {region.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 font-medium text-slate-800">{value}</p>
    </div>
  );
}

function LegendDot({
  className,
  label,
}: {
  className: string;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className={`h-2.5 w-2.5 rounded-full ${className}`} />
      <span>{label}</span>
    </span>
  );
}
