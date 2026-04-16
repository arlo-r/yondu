"use client";
import { useActionState } from "react";
import { signInWithEmail } from "@/actions/auth";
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
  const t = useTranslations("LoginPage");
  const searchParams = useSearchParams();
  const next = searchParams.get("next");
  const [state, action, isPending] = useActionState(signInWithEmail, null);
  console.log(state);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="w-full max-w-xs">
        <CardHeader>
          <CardTitle className="capitalize">
            wellcome back{t("welcome")}
          </CardTitle>
          <CardDescription className="first-letter:uppercase">
            enter your email and password to access your account.
          </CardDescription>
        </CardHeader>
        <CardPanel>
          <Form className="max-w-64" action={action}>
            <input type="hidden" name="next" value={next || ""} />
            <Field name="email">
              <FieldLabel className="capitalize">email</FieldLabel>
              <Input
                name="email"
                placeholder="you@example.com"
                required
                type="email"
              />
              <FieldError>Please enter a valid email.</FieldError>
            </Field>
            <Field name="password">
              <FieldLabel className="capitalize">password</FieldLabel>
              <Input name="password" required type="password" />
              <FieldError>Please enter a valid password.</FieldError>
            </Field>
            <Button loading={isPending} type="submit" className="capitalize">
              login
            </Button>
          </Form>
        </CardPanel>
        <CardFooter>
          <div className="flex gap-1 text-muted-foreground text-xs">
            <CircleAlertIcon className="size-3 h-lh shrink-0" />
            <p className="capitalize">
              registration is restricted. Please contact your system
              administrator to create an account.
            </p>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
