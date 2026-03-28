import { AdminConfig } from "@/types/config";

type SignatureRuleCardProps = {
  config: AdminConfig["signatureRules"];
};

export function SignatureRuleCard({ config }: SignatureRuleCardProps) {
  return (
    <section className="panel-card rounded-[30px] p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-600">
            签字候选配置
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">
            角色候选人与推荐策略
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">{config.regionNote}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-right">
          <p className="text-xs text-slate-400">默认签字角色</p>
          <p className="mt-1 text-sm font-semibold text-slate-900">{config.roleLabel}</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        {config.candidateGroups.map((group) => (
          <div
            key={group.roleName}
            className="rounded-[24px] border border-slate-200 bg-slate-50 p-5"
          >
            <h3 className="text-base font-semibold text-slate-900">{group.roleName}</h3>
            <p className="mt-3 text-xs text-slate-400">候选签署人列表</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.candidates.map((candidate) => (
                <span
                  key={candidate}
                  className="rounded-full bg-white px-3 py-1.5 text-sm text-slate-700"
                >
                  {candidate}
                </span>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3">
              <p className="text-xs text-amber-600">默认推荐</p>
              <p className="mt-1 text-sm font-semibold text-amber-800">
                {group.defaultRecommended}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
