import { FilterChip } from "@/components/ui/filter-chip";
import { STATUS_FILTER_OPTIONS } from "@/lib/constants/status";
import { TaskStatusFilter } from "@/types/task";

type TaskToolbarProps = {
  keyword: string;
  status: TaskStatusFilter;
};

export function TaskToolbar({ keyword, status }: TaskToolbarProps) {
  return (
    <section className="panel-card rounded-3xl px-6 py-5">
      <div className="flex items-center justify-between gap-6">
        <form action="/tasks" className="flex min-w-[420px] items-center gap-3">
          <input type="hidden" name="status" value={status} />
          <div className="flex-1">
            <input
              type="search"
              name="keyword"
              defaultValue={keyword}
              placeholder="搜索文件名称、模板名称"
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
            />
          </div>
          <button
            type="submit"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            查询
          </button>
        </form>

        <div className="flex items-center gap-2">
          {STATUS_FILTER_OPTIONS.map((item) => (
            <FilterChip
              key={item.value}
              label={item.label}
              value={item.value}
              isActive={status === item.value}
              keyword={keyword}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
