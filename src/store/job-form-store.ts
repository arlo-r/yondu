import { create } from "zustand";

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

  setField: <K extends keyof JobFormState>(
    field: K,
    value: JobFormState[K],
  ) => void;
  resetForm: () => void;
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

  setField: (field, value) => {
    set((state) => ({ ...state, [field]: value }));

    if (field === "resumeId")
      localStorage.setItem("last-resume", value as string);
    if (field === "platform")
      localStorage.setItem("last-platform", value as string);
  },

  resetForm: () =>
    set({
      companyName: "",
      jobTitle: "",
      location: "",
      jobDescription: "",
      appliedDate: new Date(),
    }),
}));
