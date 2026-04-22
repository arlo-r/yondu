import { getTranslations } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
export async function getSessionUser() {
  const t = await getTranslations("actions");
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error(t("errors.unauthorized"));
  }

  return { user, supabase };
}
