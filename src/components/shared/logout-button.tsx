"use client";
import { LogOut } from "lucide-react";
import { signOut } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";

export function LogoutButton() {
  const t = useTranslations("Common");
  return (
    <Button onClick={async () => await signOut()} className="gap-2">
      <LogOut aria-hidden="true" />
      <span>{t("auth.logout")}</span>
    </Button>
  );
}
