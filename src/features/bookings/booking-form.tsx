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
import { createBookingAction } from "./actions";

const bookingSchema = z.object({
  customerId: z.string().min(1),
  equipmentIds: z.array(z.string()).min(1),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
  notes: z.string(),
});

type BookingFormProps = {
  customers: { id: string; name: string }[];
  equipment: { id: string; name: string; code: string }[];
};

export function BookingForm({ customers, equipment }: BookingFormProps) {
  const t = useTranslations("bookings");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const form = useForm({
    defaultValues: {
      customerId: "",
      equipmentIds: [] as string[],
      startDate: "",
      endDate: "",
      notes: "",
    },
    validators: {
      onSubmit: bookingSchema,
    },
    onSubmit: async ({ value }) => {
      setError(null);
      setSuccess(false);
      const result = await createBookingAction(value);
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
      <form.Field name="customerId">
        {(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>{t("customer")}</FieldLabel>
            <Select
              value={field.state.value}
              onValueChange={(val) => field.handleChange(val ?? "")}
            >
              <SelectTrigger>
                <SelectValue placeholder={t("selectCustomer")} />
              </SelectTrigger>
              <SelectContent>
                {customers.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {field.state.meta.errors.length > 0 ? (
              <FieldError>{t("invalidBookingData")}</FieldError>
            ) : null}
          </Field>
        )}
      </form.Field>

      <form.Field name="equipmentIds">
        {(field) => (
          <Field>
            <FieldLabel htmlFor="equipment-ids-select">
              {t("equipment")}
            </FieldLabel>
            <input
              type="hidden"
              id="equipment-ids-select"
              value={field.state.value.join(",")}
              onChange={() => {}}
            />
            <div className="flex flex-wrap gap-2">
              {equipment.map((e) => {
                const isSelected = field.state.value.includes(e.id);
                return (
                  <button
                    type="button"
                    key={e.id}
                    onClick={() => {
                      if (isSelected) {
                        field.handleChange(
                          field.state.value.filter((id) => id !== e.id),
                        );
                      } else {
                        field.handleChange([...field.state.value, e.id]);
                      }
                    }}
                    className={`rounded border px-3 py-1 text-sm ${
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-input bg-background"
                    }`}
                  >
                    {e.name} ({e.code})
                  </button>
                );
              })}
            </div>
            {field.state.meta.errors.length > 0 ? (
              <FieldError>{t("invalidBookingData")}</FieldError>
            ) : null}
          </Field>
        )}
      </form.Field>

      <form.Field name="startDate">
        {(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>{t("startDate")}</FieldLabel>
            <Input
              id={field.name}
              type="date"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            />
            {field.state.meta.errors.length > 0 ? (
              <FieldError>{t("invalidBookingData")}</FieldError>
            ) : null}
          </Field>
        )}
      </form.Field>

      <form.Field name="endDate">
        {(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>{t("endDate")}</FieldLabel>
            <Input
              id={field.name}
              type="date"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            />
            {field.state.meta.errors.length > 0 ? (
              <FieldError>{t("invalidBookingData")}</FieldError>
            ) : null}
          </Field>
        )}
      </form.Field>

      <form.Field name="notes">
        {(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>{t("notes")}</FieldLabel>
            <Textarea
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            />
          </Field>
        )}
      </form.Field>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      {success ? (
        <p className="text-sm text-green-600">{t("addBookingSuccess")}</p>
      ) : null}
      <form.Subscribe
        selector={(state) => [state.canSubmit, state.isSubmitting]}
      >
        {([canSubmit, isSubmitting]) => (
          <SubmitButton pending={isSubmitting || !canSubmit}>
            {t("addBooking")}
          </SubmitButton>
        )}
      </form.Subscribe>
    </form>
  );
}
