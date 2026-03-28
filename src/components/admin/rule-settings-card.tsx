import { AdminConfig } from "@/types/config";

type RuleSettingsCardProps = {
  rules: AdminConfig["gateRules"];
};

export function RuleSettingsCard({ rules }: RuleSettingsCardProps) {
  return (
    <section className="panel-card rounded-[30px] p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            规则配置
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">
            准入与拒绝规则
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            明确“先印章、后签字”的验证顺序，并保留 V1 需要演示的拦截规则。
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className="rounded-[24px] border border-slate-200 bg-slate-50 px-5 py-5"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-slate-900">{rule.name}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {rule.description}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    rule.level === "高优先级"
                      ? "bg-red-50 text-red-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {rule.level}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    rule.enabled
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {rule.enabled ? "启用中" : "未启用"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
