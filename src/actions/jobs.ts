"use server";
import { getSessionUser } from "@/lib/auth-utils";
import { getTranslations } from "next-intl/server";

export async function getResumes(page: number = 1, pageSize: number = 10) {
  const t = await getTranslations("Common.errors");
  try {
    const { user, supabase } = await getSessionUser();

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    const {
      data: resumes,
      count,
      error,
    } = await supabase
      .from("resume")
      .select("name,id,updated_at", { count: "exact" })
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .range(from, to);

    if (error) throw error;

    const totalCount = count || 0;

    return {
      data: {
        resumes,
        totalPages: Math.ceil(totalCount / pageSize),
        currentPage: page,
        totalCount,
      },
      error: null,
    };
  } catch (err) {
    console.error("Unexpected Error:", err);
    return { data: null, error: t("fetchError") };
  }
}