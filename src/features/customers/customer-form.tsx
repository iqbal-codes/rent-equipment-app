"use client";

import { useForm } from "@tanstack/react-form";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { z } from "zod";
import { SubmitButton } from "@/components/app/submit-button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createCustomerAction } from "./actions";

const customerSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email().or(z.literal("")),
  address: z.string().or(z.literal("")),
  ktpNumber: z.string().or(z.literal("")),
  verificationStatus: z.enum(["unverified", "verified", "documents_received"]),
});

export function CustomerForm() {
  const t = useTranslations("customers");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const form = useForm({
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      address: "",
      ktpNumber: "",
      verificationStatus: "unverified",
    },
    validators: {
      onSubmit: customerSchema,
    },
    onSubmit: async ({ value }) => {
      setError(null);
      setSuccess(false);
      const result = await createCustomerAction(value);
      if (!result.ok) {
        setError(result.message);
      } else {
        setSuccess(true);
        form.reset();
      }
    },
  });

  return (
    <form
      className="space-y-4 rounded-lg border p-4"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        form.handleSubmit();
      }}
    >
      <form.Field name="name">
        {(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>{t("customerName")}</FieldLabel>
            <Input
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            />
            {field.state.meta.errors.length > 0 ? (
              <FieldError>{t("invalidCustomerData")}</FieldError>
            ) : null}
          </Field>
        )}
      </form.Field>
      <form.Field name="phone">
        {(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>
              {t("phone") || "Phone"}
            </FieldLabel>
            <Input
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            />
            {field.state.meta.errors.length > 0 ? (
              <FieldError>{t("invalidCustomerData")}</FieldError>
            ) : null}
          </Field>
        )}
      </form.Field>
      <form.Field name="email">
        {(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>
              {t("email") || "Email"}
            </FieldLabel>
            <Input
              id={field.name}
              type="email"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            />
            {field.state.meta.errors.length > 0 ? (
              <FieldError>{t("invalidCustomerData")}</FieldError>
            ) : null}
          </Field>
        )}
      </form.Field>
      <form.Field name="address">
        {(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>
              {t("address") || "Address"}
            </FieldLabel>
            <Textarea
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            />
            {field.state.meta.errors.length > 0 ? (
              <FieldError>{t("invalidCustomerData")}</FieldError>
            ) : null}
          </Field>
        )}
      </form.Field>
      <form.Field name="ktpNumber">
        {(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>
              {t("idNumber") || "ID Number"}
            </FieldLabel>
            <Input
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            />
            {field.state.meta.errors.length > 0 ? (
              <FieldError>{t("invalidCustomerData")}</FieldError>
            ) : null}
          </Field>
        )}
      </form.Field>
      <form.Field name="verificationStatus">
        {(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>
              {t("verificationStatus")}
            </FieldLabel>
            <Select
              value={field.state.value}
              onValueChange={(val) =>
                field.handleChange(
                  val as "unverified" | "verified" | "documents_received",
                )
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="unverified">{t("unverified")}</SelectItem>
                <SelectItem value="documents_received">
                  {t("documentsReceived")}
                </SelectItem>
                <SelectItem value="verified">{t("verified")}</SelectItem>
              </SelectContent>
            </Select>
            {field.state.meta.errors.length > 0 ? (
              <FieldError>{t("invalidCustomerData")}</FieldError>
            ) : null}
          </Field>
        )}
      </form.Field>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      {success ? (
        <p className="text-sm text-green-600">{t("addCustomerSuccess")}</p>
      ) : null}
      <form.Subscribe
        selector={(state) => [state.canSubmit, state.isSubmitting]}
      >
        {([canSubmit, isSubmitting]) => (
          <SubmitButton pending={isSubmitting || !canSubmit}>
            {t("addCustomer")}
          </SubmitButton>
        )}
      </form.Subscribe>
    </form>
  );
}
