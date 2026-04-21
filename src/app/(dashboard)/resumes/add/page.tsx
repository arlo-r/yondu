"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { CVUploader } from "@/components/shared/cv-uploader";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AiLoader } from "@/components/shared/ai-loader";
import { analyzeResumeAction, ResumeAnalysisData } from "@/actions/analyze";
import { addResume } from "@/actions/resumes";
import { ResumeInsights } from "../_components/resume/resume-insights";
import { useState, useTransition } from "react";
import { Footer } from "./_components/footer";
import { toastManager } from "@/components/ui/toast";

export default function AddResumePage() {
  const t = useTranslations("Resumes");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [insights, setInsights] = useState<undefined | ResumeAnalysisData>(
    undefined,
  );
  const [AIThinking, setAIThinking] = useState<boolean>(false);
  const [filePath, setFilePath] = useState<string>("");
  const [resumeTitle, setResumeTitle] = useState<string>("");
  const backToList = () => {
    router.push("/resumes");
  };
  const handleAnalysis = async (finalPath: string) => {
    setFilePath(finalPath);
    setAIThinking(true);
    const result = await analyzeResumeAction(finalPath);
    if (result.success && result.data) {
      setInsights(result.data);
      setResumeTitle(result.data.detected_role || "");
      setAIThinking(false);
    } else {
      setAIThinking(false);
      toastManager.add({
        title: t("analysisError.title"),
        description: t("analysisError.description"),
        type: "error",
      });
    }
  };

  const handleSave = () => {
    startTransition(async () => {
      const result = await addResume({
        name: resumeTitle,
        fileUrl: filePath,
        analysis: insights,
      });

      if (result?.error) {
        toastManager.add({
          title: t("saveError.title"),
          description: t("saveError.description"),
          type: "error",
        });
      } else {
        backToList();
      }
    });
  };

  return (
    <div className="pb-24">
      <Card className="overflow-hidden border-border/40 bg-linear-to-b from-card to-card/50 shadow-sm mb-4">
        <CardContent className="pt-6">
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm font-medium">
                {t("addResume.titleLabel")}
              </Label>
              <Input
                id="title"
                value={resumeTitle}
                onChange={(e) => setResumeTitle(e.target.value)}
                placeholder={t("addResume.titlePlaceholder")}
                type="text"
                className="bg-background/50"
              />
            </div>

            <CVUploader
              onUploadComplete={(url) => handleAnalysis(url)}
              className="mt-2"
            />
          </div>
        </CardContent>
      </Card>

      {AIThinking && (
        <AiLoader title={t("aiLoader.title")} info={t("aiLoader.info")} />
      )}

      {insights && <ResumeInsights data={insights} />}
      <Footer
        status={!insights || !resumeTitle}
        loading={isPending}
        saveAction={handleSave}
        cancelAction={backToList}
      />
    </div>
  );
}
