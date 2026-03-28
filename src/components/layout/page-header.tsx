type PageHeaderProps = {
  title: string;
  description: string;
  actionLabel?: string;
};

export function PageHeader({
  title,
  description,
  actionLabel,
}: PageHeaderProps) {
  return (
    <section className="panel-card rounded-3xl px-8 py-7">
      <div className="flex items-start justify-between gap-6">
        <div className="max-w-4xl space-y-3">
          <div className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            V1 演示系统
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              {title}
            </h2>
            <p className="text-sm leading-7 text-slate-600">{description}</p>
          </div>
        </div>
        {actionLabel ? (
          <button
            type="button"
            className="rounded-2xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:bg-blue-800"
          >
            {actionLabel}
          </button>
        ) : null}
      </div>
    </section>
  );
}
