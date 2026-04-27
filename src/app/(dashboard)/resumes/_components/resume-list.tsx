import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { FileText } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { ResumeListSkeleton } from "./resume-list-skeleton";
import { ResumeItem } from "./resume-item";
export interface Resume {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
}

interface ResumeListProps {
  resumes: Resume[];
  isLoading?: boolean;
  deletingResumeId: string | null;
  onRemove: (id: string) => void;
}

export function ResumeList({
  resumes,
  isLoading = false,  
  deletingResumeId,
  onRemove,
}: ResumeListProps) {
  const t = useTranslations("Pages.resumesPage");
  const router = useRouter();

  if (isLoading) {
    return <ResumeListSkeleton />;
  }

  if (resumes.length === 0) {
    return (
      <EmptyState
        title={t("emptyState.title")}
        description={t("emptyState.description")}
        actionText={t("emptyState.action")}
        icon={FileText}
        onAction={() => {
          router.push("/resumes/add");
        }}
      />
    );
  }

  return (
    <div>
      <div className="space-y-3">
        {resumes.map((resume) => (
          <ResumeItem
            key={resume.id}
            actionDisable={deletingResumeId==resume.id}
            resume={resume}
            onRemove={onRemove}
          />
        ))}
      </div>
    </div>
  );
}
