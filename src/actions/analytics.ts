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


export async function getAiInsightsAction(): Promise<ActionResponse<any>> {
  const { user, supabase } = await getSessionUser();
  const t = await getTranslations("Common.errors");

  try {
    const { data: avgScore, error: rpcError } = await supabase.rpc('get_avg_match_score', {
      uid: user.id
    });

    if (rpcError) throw rpcError;
    const { data: insights, error } = await supabase
      .from("job")
      .select("analysis")
      .not("analysis", "is", null)
      .eq("user_id", user.id);

    if (error) throw error;

    const strengthsMap: Record<string, number> = {};
    const gapsMap: Record<string, number> = {};

    insights.forEach((job: any) => {
      job.analysis?.analysis?.strengths?.forEach((s: string) => strengthsMap[s] = (strengthsMap[s] || 0) + 1);
      job.analysis?.analysis?.gaps?.forEach((g: string) => gapsMap[g] = (gapsMap[g] || 0) + 1);
    });

    return {
      data: {
        avgMatchScore: Math.round(Number(avgScore) || 0),
        topStrengths: Object.entries(strengthsMap).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 5),
        recurringGaps: Object.entries(gapsMap).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 5),
      },
      error: null
    };
  } catch (err) {
    return { data: null, error: t("fetchError") };
  }
}