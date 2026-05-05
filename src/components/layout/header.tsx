"use client";

import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { EllipsisVertical } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { LogoutButton } from "@/components/shared/logout-button";
import { ModeToggle } from "./mode-toggle";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export function Header() {
  const t = useTranslations("Common.header");
  const pathname = usePathname();

  const navItems = [
    { href: "/resumes", label: t("resumes") },
    { href: "/jobs", label: t("jobs") },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="sm:hidden">
            <Sheet>
              <SheetTrigger
                render={
                  <Button variant="ghost" size="icon" className="size-8">
                    <EllipsisVertical className="size-5" />
                  </Button>
                }
              />
              <SheetContent side="right" className="w-70 sm:w-87.5 pt-4">
                <nav className="flex flex-col gap-4 mt-8 px-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "text-lg font-medium transition-colors p-2 rounded-lg",
                        pathname.startsWith(item.href)
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted",
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 transition-opacity hover:opacity-90"
          >
            <div className="relative size-8">
              <Image
                src="/logo.png"
                alt="Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>
          <nav className="hidden sm:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-3.75 h-0.5 bg-primary animate-in fade-in zoom-in duration-300" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <ModeToggle />
          <Separator
            orientation="vertical"
            className="mx-1 h-4 hidden sm:block"
          />
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}
