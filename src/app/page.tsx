"use client";
import { useTranslations } from "next-intl";
import { signOut } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
export default function Home() {
  const t = useTranslations("Dashboard");

  return (
    <div className=" container mx-auto px-4">
      <Button
        onClick={async () => await signOut()}
        className="gap-2"
      >
        <LogOut size={16} />
        <span>Logout</span>
      </Button>
      {t("hi")}
    </div>
  );
}
