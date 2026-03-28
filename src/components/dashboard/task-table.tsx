import Link from "next/link";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusBadge } from "@/components/ui/status-badge";
import { TaskListItem } from "@/types/task";

type TaskTableProps = {
  tasks: TaskListItem[];
};

export function TaskTable({ tasks }: TaskTableProps) {
  if (tasks.length === 0) {
    return (
      <EmptyState
        title="当前没有匹配的任务"
        description="请尝试调整状态筛选或搜索关键词。V1 演示系统仅展示固定模板单据的 Mock 任务数据。"
      />
    );
  }

  return (
    <section className="panel-card overflow-hidden rounded-3xl">
      <div className="border-b border-slate-200 bg-slate-50/80 px-6 py-4">
        <div className="grid grid-cols-[2.3fr_1.2fr_1fr_1.1fr_1.1fr_0.8fr] items-center gap-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
          <span>文件名称</span>
          <span>上传时间</span>
          <span>任务状态</span>
          <span>印章结论</span>
          <span>签字结论</span>
          <span className="text-right">操作</span>
        </div>
      </div>

      <div className="divide-y divide-slate-100">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="grid grid-cols-[2.3fr_1.2fr_1fr_1.1fr_1.1fr_0.8fr] items-center gap-4 px-6 py-5 transition hover:bg-slate-50/80"
          >
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-900">{task.fileName}</p>
              <p className="text-xs text-slate-500">
                模板：{task.templateName}
              </p>
            </div>
            <p className="text-sm text-slate-600">{task.uploadTime}</p>
            <StatusBadge status={task.status} />
            <p className="text-sm font-medium text-slate-700">{task.sealConclusion}</p>
            <p className="text-sm font-medium text-slate-700">
              {task.signatureConclusion}
            </p>
            <div className="text-right">
              <Link
                href={`/tasks/${task.id}`}
                className="inline-flex rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              >
                查看详情
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
