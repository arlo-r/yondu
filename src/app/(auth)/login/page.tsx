"use client";
import { useActionState } from "react";
import { signInWithEmailAction } from "@/actions/auth";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CircleAlertIcon } from "lucide-react";

export default function LoginPage() {
  const t = useTranslations("Pages.loginPage");
  const searchParams = useSearchParams();
  const next = searchParams.get("next");
  const [state, action, isPending] = useActionState(signInWithEmailAction, null);
  console.log(state);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="w-full max-w-xs">
        <CardHeader>
          <CardTitle className="capitalize">{t("welcome")}</CardTitle>
          <CardDescription>{t("topInfo")}</CardDescription>
        </CardHeader>
        <CardPanel>
          <Form className="max-w-64" action={action}>
            <input type="hidden" name="next" value={next || ""} />
            <Field name="email">
              <FieldLabel className="capitalize">{t("email")}</FieldLabel>
              <Input
                name="email"
                placeholder="you@example.com"
                required
                type="email"
              />
              <FieldError>{t("invalidEmail")}</FieldError>
            </Field>
            <Field name="password">
              <FieldLabel className="capitalize">{t("password")}</FieldLabel>
              <Input name="password" required type="password" />
              <FieldError>{t("invalidPassword")}</FieldError>
            </Field>
            <Button loading={isPending} type="submit" className="capitalize">
              {t("login")}
            </Button>
          </Form>
        </CardPanel>
        <CardFooter>
          <div className="flex gap-1 text-muted-foreground text-xs">
            <CircleAlertIcon className="size-3 h-lh shrink-0" />
            <p className="capitalize">{t("registerNotice")}</p>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
