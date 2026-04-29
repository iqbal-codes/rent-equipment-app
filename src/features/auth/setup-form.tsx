"use client";

import { useForm } from "@tanstack/react-form";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { z } from "zod";
import { SubmitButton } from "@/components/app/submit-button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createFirstStaffAction } from "./actions";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  setupToken: z.string().min(16),
});

export function SetupForm() {
  const t = useTranslations("auth");
  const [error, setError] = useState<string | null>(null);
  const form = useForm({
    defaultValues: { name: "", email: "", password: "", setupToken: "" },
    validators: { onSubmit: schema },
    onSubmit: async ({ value }) => {
      setError(null);
      const result = await createFirstStaffAction(value);
      if (!result.ok) {
        setError(result.message);
      }
    },
  });

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        form.handleSubmit();
      }}
    >
      <FieldGroup>
        <form.Field name="name">
          {(field) => (
            <Field>
              <FieldLabel htmlFor={field.name}>{t("name")}</FieldLabel>
              <Input
                id={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
              />
              {field.state.meta.errors.length > 0 ? (
                <FieldError>{t("nameInvalid")}</FieldError>
              ) : null}
            </Field>
          )}
        </form.Field>
        <form.Field name="email">
          {(field) => (
            <Field>
              <FieldLabel htmlFor={field.name}>{t("email")}</FieldLabel>
              <Input
                id={field.name}
                type="email"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
              />
              {field.state.meta.errors.length > 0 ? (
                <FieldError>{t("emailInvalid")}</FieldError>
              ) : null}
            </Field>
          )}
        </form.Field>
        <form.Field name="password">
          {(field) => (
            <Field>
              <FieldLabel htmlFor={field.name}>{t("password")}</FieldLabel>
              <Input
                id={field.name}
                type="password"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
              />
              {field.state.meta.errors.length > 0 ? (
                <FieldError>{t("passwordInvalid")}</FieldError>
              ) : null}
            </Field>
          )}
        </form.Field>
        <form.Field name="setupToken">
          {(field) => (
            <Field>
              <FieldLabel htmlFor={field.name}>{t("setupToken")}</FieldLabel>
              <Input
                id={field.name}
                type="password"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
              />
              {field.state.meta.errors.length > 0 ? (
                <FieldError>{t("setupTokenInvalid")}</FieldError>
              ) : null}
            </Field>
          )}
        </form.Field>
      </FieldGroup>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <form.Subscribe
        selector={(state) => [state.canSubmit, state.isSubmitting]}
      >
        {([canSubmit, isSubmitting]) => (
          <SubmitButton pending={isSubmitting || !canSubmit}>
            {t("createAdmin")}
          </SubmitButton>
        )}
      </form.Subscribe>
    </form>
  );
}
