"use client";
import { useTranslations } from "next-intl";
export default function Home() {
  const t = useTranslations("pages.dashboard");
  return <div>{t("hi")}</div>;
}
