import { notFound } from "next/navigation";
import { ActionBar } from "@/components/result/action-bar";
import { DocumentPreview } from "@/components/result/document-preview";
import { OcrFieldsCard } from "@/components/result/ocr-fields-card";
import { SealReviewCard } from "@/components/result/seal-review-card";
import { SignatureReviewCard } from "@/components/result/signature-review-card";
import { ValidationSummaryCard } from "@/components/result/validation-summary-card";
import { getTaskDetail } from "@/lib/mock/task-details";

type TaskDetailPageProps = {
  params: Promise<{
    taskId: string;
  }>;
};

export default async function TaskDetailPage({ params }: TaskDetailPageProps) {
  const { taskId } = await params;
  const detail = getTaskDetail(taskId);

  if (!detail) {
    notFound();
  }

  return (
    <div className="grid grid-cols-[1.05fr_0.95fr] gap-6">
      <DocumentPreview detail={detail} />

      <div className="space-y-5">
        <ValidationSummaryCard detail={detail} />
        <SealReviewCard detail={detail} />
        <SignatureReviewCard detail={detail} />
        <OcrFieldsCard detail={detail} />
        <ActionBar detail={detail} />
      </div>
    </div>
  );
}
