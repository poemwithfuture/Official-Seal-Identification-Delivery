import { AdminConfig } from "@/types/config";

type TemplateConfigCardProps = {
  config: AdminConfig["template"];
};

export function TemplateConfigCard({ config }: TemplateConfigCardProps) {
  return (
    <section className="panel-card rounded-[30px] p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">
            模板区域配置
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">
            固定模板与关键区域
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
            {config.description}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-right">
          <p className="text-xs text-slate-400">模板版本</p>
          <p className="mt-1 text-sm font-semibold text-slate-900">
            {config.name} / {config.version}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-[1.05fr_0.95fr] gap-5">
        <div className="rounded-[26px] border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] p-5">
          <div className="relative h-[360px] rounded-[24px] border border-slate-200 bg-white">
            <div className="absolute inset-x-6 top-6 h-9 rounded-xl border border-slate-200 bg-slate-50" />
            <div className="absolute inset-x-6 top-20 h-18 rounded-2xl border border-slate-200 bg-slate-50" />
            <div className="absolute left-6 right-28 top-52 h-14 rounded-2xl border border-slate-200 bg-slate-50" />
            <div className="absolute inset-x-6 bottom-16 h-20 rounded-2xl border border-slate-200 bg-slate-50" />

            <PreviewBox
              label={config.sealRegion.label}
              colorClass="border-red-500 bg-red-500/8 text-red-700"
              x={config.sealRegion.x}
              y={config.sealRegion.y}
              width={config.sealRegion.width}
              height={config.sealRegion.height}
            />
            <PreviewBox
              label={config.signatureRegion.label}
              colorClass="border-amber-500 bg-amber-500/8 text-amber-700"
              x={config.signatureRegion.x}
              y={config.signatureRegion.y}
              width={config.signatureRegion.width}
              height={config.signatureRegion.height}
            />
            {config.fieldRegions.map((region) => (
              <PreviewBox
                key={region.id}
                label={region.label}
                colorClass="border-blue-500 bg-blue-500/8 text-blue-700"
                x={region.x}
                y={region.y}
                width={region.width}
                height={region.height}
              />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <RegionItem title="印章区域" region={config.sealRegion} />
          <RegionItem title="签字区域" region={config.signatureRegion} />
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
            <h3 className="text-base font-semibold text-slate-900">基础字段区域</h3>
            <div className="mt-4 space-y-3">
              {config.fieldRegions.map((region) => (
                <div
                  key={region.id}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-slate-900">{region.label}</p>
                    <p className="text-xs text-slate-400">
                      X:{region.x}% / Y:{region.y}%
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {region.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RegionItem({
  title,
  region,
}: {
  title: string;
  region: ConfigRegionLike;
}) {
  return (
    <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        <p className="text-xs text-slate-400">
          W:{region.width}% / H:{region.height}%
        </p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <Meta label="X 坐标" value={`${region.x}%`} />
        <Meta label="Y 坐标" value={`${region.y}%`} />
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-600">{region.description}</p>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 font-medium text-slate-900">{value}</p>
    </div>
  );
}

function PreviewBox({
  label,
  colorClass,
  x,
  y,
  width,
  height,
}: {
  label: string;
  colorClass: string;
  x: number;
  y: number;
  width: number;
  height: number;
}) {
  return (
    <div
      className={`absolute rounded-2xl border-2 ${colorClass}`}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${width}%`,
        height: `${height}%`,
      }}
    >
      <span className="absolute -top-3 left-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold shadow-sm">
        {label}
      </span>
    </div>
  );
}

type ConfigRegionLike = {
  x: number;
  y: number;
  width: number;
  height: number;
  description: string;
};
