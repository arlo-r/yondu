"use client";
import { useTranslations } from "next-intl";
import { LogoutButton } from "../auth/logout-button";
export function Header() {
  const t = useTranslations("Dashboard");
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container flex h-14 items-center justify-between">
        <div className="font-bold">Title</div>
        <div className="flex items-center gap-2">
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}
