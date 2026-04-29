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
import { createEquipmentAction } from "./actions";

const equipmentSchema = z.object({
  name: z.string().min(1),
  code: z.string().min(1),
  category: z.string().min(1),
  dailyRate: z.number().int().min(0),
  status: z.enum(["available", "maintenance", "inactive"]),
  description: z.string(),
});

export function EquipmentForm() {
  const t = useTranslations("equipment");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const form = useForm({
    defaultValues: {
      name: "",
      code: "",
      category: "",
      dailyRate: 0,
      status: "available",
      description: "",
    },
    validators: {
      onSubmit: equipmentSchema,
    },
    onSubmit: async ({ value }) => {
      setError(null);
      setSuccess(false);
      const result = await createEquipmentAction({
        ...value,
        dailyRate: Number(value.dailyRate),
      });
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
            <FieldLabel htmlFor={field.name}>{t("equipmentName")}</FieldLabel>
            <Input
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            />
            {field.state.meta.errors.length > 0 ? (
              <FieldError>{t("invalidEquipmentData")}</FieldError>
            ) : null}
          </Field>
        )}
      </form.Field>
      <form.Field name="code">
        {(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>{t("equipmentCode")}</FieldLabel>
            <Input
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            />
            {field.state.meta.errors.length > 0 ? (
              <FieldError>{t("invalidEquipmentData")}</FieldError>
            ) : null}
          </Field>
        )}
      </form.Field>
      <form.Field name="category">
        {(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>{t("category")}</FieldLabel>
            <Input
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            />
            {field.state.meta.errors.length > 0 ? (
              <FieldError>{t("invalidEquipmentData")}</FieldError>
            ) : null}
          </Field>
        )}
      </form.Field>
      <form.Field name="dailyRate">
        {(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>{t("dailyRate")}</FieldLabel>
            <Input
              id={field.name}
              type="number"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) =>
                field.handleChange(event.target.valueAsNumber)
              }
            />
            {field.state.meta.errors.length > 0 ? (
              <FieldError>{t("invalidEquipmentData")}</FieldError>
            ) : null}
          </Field>
        )}
      </form.Field>
      <form.Field name="status">
        {(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>{t("status")}</FieldLabel>
            <Select
              value={field.state.value}
              onValueChange={(val) =>
                field.handleChange(
                  val as "available" | "maintenance" | "inactive",
                )
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="available">{t("available")}</SelectItem>
                <SelectItem value="maintenance">{t("maintenance")}</SelectItem>
                <SelectItem value="inactive">{t("inactive")}</SelectItem>
              </SelectContent>
            </Select>
            {field.state.meta.errors.length > 0 ? (
              <FieldError>{t("invalidEquipmentData")}</FieldError>
            ) : null}
          </Field>
        )}
      </form.Field>
      <form.Field name="description">
        {(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>{t("description")}</FieldLabel>
            <Textarea
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            />
            {field.state.meta.errors.length > 0 ? (
              <FieldError>{t("invalidEquipmentData")}</FieldError>
            ) : null}
          </Field>
        )}
      </form.Field>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      {success ? (
        <p className="text-sm text-green-600">{t("addEquipmentSuccess")}</p>
      ) : null}
      <form.Subscribe
        selector={(state) => [state.canSubmit, state.isSubmitting]}
      >
        {([canSubmit, isSubmitting]) => (
          <SubmitButton pending={isSubmitting || !canSubmit}>
            {t("addEquipment")}
          </SubmitButton>
        )}
      </form.Subscribe>
    </form>
  );
}
