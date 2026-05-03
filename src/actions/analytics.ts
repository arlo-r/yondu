"use server";
import { getSessionUser } from "@/lib/auth-utils";
import { getTranslations } from "next-intl/server";

// --- Types ---
export type ActionResponse<T> = {
  data: T | null;
  error: string | null;
};

// --- Actions ---

export async function getDashboardStatsAction(): Promise<ActionResponse<any>> {
  const { user, supabase } = await getSessionUser();
  const t = await getTranslations("Common.errors");

  try {
    const { data, error } = await supabase
      .from("job")
      .select("status, applied_at")
      .eq("user_id", user.id);

    if (error) throw error;

    const stats = {
      total: data.length,
      interviews: data.filter((j) => j.status === "interviewing").length,
      offers: data.filter((j) => j.status === "offered").length,
      rejections: data.filter((j) => j.status === "rejected").length,

      responseRate: data.length > 0 
        ? Math.round((data.filter(j => j.status !== 'applied').length / data.length) * 100) 
        : 0
    };

    return { data: stats, error: null };
  } catch (err) {
    return { data: null, error: t("fetchError") };
  }
}
