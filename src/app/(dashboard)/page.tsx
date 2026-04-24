"use client";
import { useTranslations } from "next-intl";
export default function Home() {
  const t = useTranslations("Pages.dashboard");
  return <div>{t("hi")}</div>;
}
