"use client";
import { useState } from "react";
import { FileText, Loader2, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

interface CVUploaderProps {
  onUploadComplete: (path: string) => void;
  className?: string;
}

export function CVUploader({ onUploadComplete, className }: CVUploaderProps) {
  const t = useTranslations("Common.uploader");
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const supabase = createClient();

  const uploadToSupabase = async (file: File) => {
    if (file.type !== "application/pdf") {
      alert(t("typeError"));
      return;
    }

    setLoading(true);
    setStatus("idle");

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const fileExt = file.name.split(".").pop();
        const fileName = `${crypto.randomUUID()}.${fileExt}`;
        const filePath = `${user.id}/pending/${fileName}`;

        const { error } = await supabase.storage
          .from("cvs")
          .upload(filePath, file);
        if (error) throw error;

        setStatus("success");
        onUploadComplete(fileName);
      }
    } catch (error) {
      console.error("Upload error:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={className}>
      <div
        className={cn(
          "group relative flex h-48 w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/20 bg-muted/5 transition-all duration-300 hover:bg-[#f0f0f0]",
          isDragging && "border-primary bg-primary/5 scale-[0.98]",
          status === "success" && "border-green-500/50 bg-green-50/50",
        )}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const file = e.dataTransfer.files?.[0];
          if (file) uploadToSupabase(file);
        }}
      >
        <input
          type="file"
          accept=".pdf"
          className="absolute inset-0 z-10 cursor-pointer opacity-0"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) uploadToSupabase(file);
          }}
          disabled={loading}
        />

        <div className="flex flex-col items-center text-center p-6">
          {loading ? (
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          ) : status === "success" ? (
            <CheckCircle2 className="h-10 w-10 text-green-500" />
          ) : (
            <FileText className="h-10 w-10 text-muted-foreground group-hover:text-primary transition-colors" />
          )}

          <p className="mt-2 text-sm font-medium">
            {loading
              ? t("uploading")
              : status === "success"
                ? t("successful")
                : t("dragHere")}
          </p>
        </div>
      </div>
    </div>
  );
}
