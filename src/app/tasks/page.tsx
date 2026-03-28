import { PageHeader } from "@/components/layout/page-header";
import { TaskTable } from "@/components/dashboard/task-table";
import { TaskToolbar } from "@/components/dashboard/task-toolbar";
import { getTaskList } from "@/lib/mock/tasks";
import { TaskStatusFilter } from "@/types/task";

type TaskDashboardPageProps = {
  searchParams?: Promise<{
    keyword?: string;
    status?: TaskStatusFilter;
  }>;
};

export default async function TaskDashboardPage({
  searchParams,
}: TaskDashboardPageProps) {
  const params = (await searchParams) ?? {};
  const keyword = params.keyword?.trim() ?? "";
  const status = params.status ?? "ALL";

  const tasks = getTaskList().filter((task) => {
    const matchesKeyword =
      keyword.length === 0 ||
      task.fileName.includes(keyword) ||
      task.templateName.includes(keyword);

    const matchesStatus = status === "ALL" || task.status === status;
    return matchesKeyword && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="任务看板"
        description="面向固定模板单据的校验识别演示入口，优先展示印章校验结论、签字结论与待确认任务。"
        actionLabel="上传演示文件"
      />
      <TaskToolbar keyword={keyword} status={status} />
      <TaskTable tasks={tasks} />
    </div>
  );
}
