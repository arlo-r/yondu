import { create } from "zustand";
import { JobMatchAnalysisType } from "@/actions/analyze-job";
interface JobFormState {
  resumeId: string | null;
  platform: string | null;
  appliedDate: Date | undefined;
  companyName: string;
  jobTitle: string;
  location: string;
  workType: string | null;
  salary: string;
  notes: string;
  jobDescription: string;
  aiResult: JobMatchAnalysisType | null;
  isAIProcessing: boolean;
  setField: <K extends keyof JobFormState>(
    field: K,
    value: JobFormState[K],
  ) => void;
  resetForm: () => void;
}

type StringKeys<T> = {
  [K in keyof T]: T[K] extends string ? K : never;
}[keyof T];

interface JobFormState {
  updateFieldsIfEmpty: (
    updates: Partial<Pick<JobFormState, StringKeys<JobFormState>>>,
  ) => void;
}

export const JobFormStore = create<JobFormState>((set) => ({
  resumeId:
    typeof window !== "undefined"
      ? localStorage.getItem("last-resume") || null
      : null,
  platform:
    typeof window !== "undefined"
      ? localStorage.getItem("last-platform") || "linkedin"
      : "linkedin",
  appliedDate: new Date(),
  companyName: "",
  jobTitle: "",
  location: "",
  workType: "",
  salary: "",
  notes: "",
  jobDescription: "",
  aiResult: null,
  isAIProcessing: false,
  setField: (field, value) => {
    set((state) => ({ ...state, [field]: value }));

    if (field === "resumeId" || field === "platform") {
      if (typeof window !== "undefined") {
        localStorage.setItem(
          `last-${field === "resumeId" ? "resume" : "platform"}`,
          value as string,
        );
      }
    }
  },
  updateFieldsIfEmpty: (updates) => {
    set((state) => {
      // ایجاد یک شیء جدید برای آپدیت‌های معتبر
      const validUpdates: Partial<JobFormState> = {};
      let hasChanges = false;

      // استفاده از کستینگ برای اینکه بفهمیم داریم روی کلیدهای JobFormState می‌چرخیم
      const keys = Object.keys(updates) as Array<keyof typeof updates>;

      for (const key of keys) {
        const currentValue = state[key];
        const newValue = updates[key];

        // فقط اگر فیلد فعلی خالی بود و مقدار جدید وجود داشت
        if ((currentValue === "" || currentValue === null) && newValue) {
          validUpdates[key] = newValue;
          hasChanges = true;
        }
      }

      return hasChanges ? { ...state, ...validUpdates } : state;
    });
  },
  resetForm: () =>
    set({
      companyName: "",
      jobTitle: "",
      location: "",
      jobDescription: "",
      aiResult: null,
      isAIProcessing: false,
      appliedDate: new Date(),
    }),
}));
