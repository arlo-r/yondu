"use client";
import { useTranslations } from "next-intl";
export default function Home() {
  const t = useTranslations("Dashboard");
  return <div className=" container mx-auto px-4">{t("hi")}</div>;
}
