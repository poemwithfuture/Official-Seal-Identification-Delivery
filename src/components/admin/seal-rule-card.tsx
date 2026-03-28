import { AdminConfig } from "@/types/config";

type SealRuleCardProps = {
  config: AdminConfig["sealRules"];
};

export function SealRuleCard({ config }: SealRuleCardProps) {
  return (
    <section className="rounded-[30px] border border-blue-200 bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] p-7 shadow-[0_24px_60px_rgba(29,78,216,0.10)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">
            印章白名单配置
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">
            白名单单位与印章规则
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            管理可识别的合法盖章单位，并控制轻度残缺章是否允许人工确认。
          </p>
        </div>
        <div className="rounded-2xl bg-blue-50 px-4 py-3 text-right">
          <p className="text-xs text-blue-500">白名单单位数</p>
          <p className="mt-1 text-xl font-semibold text-blue-800">
            {config.whitelistUnits.length}
          </p>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-[24px] border border-slate-200 bg-white">
        <div className="grid grid-cols-[1.1fr_1fr_0.95fr_1.5fr] gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
          <span>单位名称</span>
          <span>展示标签</span>
          <span>样章状态</span>
          <span>备注</span>
        </div>
        <div className="divide-y divide-slate-100">
          {config.whitelistUnits.map((item) => (
            <div
              key={item.unitName}
              className="grid grid-cols-[1.1fr_1fr_0.95fr_1.5fr] gap-4 px-5 py-4"
            >
              <span className="text-sm font-semibold text-slate-900">{item.unitName}</span>
              <span className="text-sm text-slate-700">{item.unitLabel}</span>
              <span className="text-sm text-slate-700">{item.sampleStatus}</span>
              <span className="text-sm leading-7 text-slate-600">{item.remark}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-4">
        <RuleToggle
          label="轻度残缺章可人工确认"
          enabled={config.allowManualConfirmForMildDefect}
        />
        <RuleToggle label="无印章直接拒绝" enabled={config.rejectIfNoSeal} />
        <RuleToggle
          label="重度残缺章直接拒绝"
          enabled={config.rejectIfSevereDefectSeal}
        />
      </div>
    </section>
  );
}

function RuleToggle({ label, enabled }: { label: string; enabled: boolean }) {
  return (
    <div className="rounded-[22px] border border-slate-200 bg-white px-4 py-4">
      <p className="text-sm font-medium text-slate-800">{label}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-slate-400">当前状态</span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            enabled ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
          }`}
        >
          {enabled ? "已启用" : "未启用"}
        </span>
      </div>
    </div>
  );
}
