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

export async function getUpcomingInterviewsAction(): Promise<ActionResponse<any[]>> {
  const { user, supabase } = await getSessionUser();
  const t = await getTranslations("Common.errors");

  try {
    const { data, error } = await supabase
      .from("job")
      .select("id, title, company_name, location, interview_date")
      .eq("user_id", user.id)
      .eq("status", "interviewing")
      .gte("interview_date", new Date().toISOString())
      .order("interview_date", { ascending: true })
      .limit(5);

    if (error) throw error;
    return { data: data || [], error: null };
  } catch (err) {
    return { data: null, error: t("fetchError") };
  }
}

export async function getApplicationsTimelineAction(): Promise<ActionResponse<any[]>> {
  const { user, supabase } = await getSessionUser();
  const t = await getTranslations("Common.errors");

  try {
    const eightWeeksAgo = new Date();
    eightWeeksAgo.setDate(eightWeeksAgo.getDate() - 56);

    const { data, error } = await supabase
      .from("job")
      .select("applied_at")
      .eq("user_id", user.id)
      .gte("applied_at", eightWeeksAgo.toISOString());

    if (error) throw error;

    const timelineMap: Record<string, number> = {};
    data.forEach(job => {
      const date = new Date(job.applied_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      timelineMap[date] = (timelineMap[date] || 0) + 1;
    });

    const timelineData = Object.entries(timelineMap).map(([date, count]) => ({
      date,
      count
    }));

    return { data: timelineData, error: null };
  } catch (err) {
    return { data: null, error: t("fetchError") };
  }
}

export async function getStatusFunnelAction() {
  const { supabase, user } = await getSessionUser();

  const { data, error } = await supabase
    .from("job")
    .select("status")
    .eq("user_id", user.id);

  if (error) throw error;

  const counts = data.reduce((acc: Record<string, number>, job) => {
    acc[job.status] = (acc[job.status] || 0) + 1;
    return acc;
  }, {});

  return {
    data: {
      counts,
      total: data.length,
    },
    error: null,
  };
}

export async function getRecentActivityAction() {
  const { supabase, user } = await getSessionUser();

  const { data, error } = await supabase
    .from("job")
    .select("id, title, company_name, platform, status, updated_at")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false })
    .limit(7);

  if (error) throw error;

  return { data, error: null };
}