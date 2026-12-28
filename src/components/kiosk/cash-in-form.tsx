"use client";

import { Loader2 } from "lucide-react";

import { FieldError } from "@/components/kiosk/field-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCashInForm } from "@/hooks/use-cash-in-form";
import { todayInManila } from "@/lib/dates";
import { formatPeso } from "@/lib/format";
import type { CashInRow } from "@/lib/kiosk/queries";
import { cn } from "@/lib/utils";

interface CashInFormProps {
  accountId: string;
  usedThisMonth: number;
  /** When set, the form edits this record. */
  cashIn?: CashInRow;
  onSaved?: () => void;
}

export function CashInForm({ accountId, usedThisMonth, cashIn, onSaved }: CashInFormProps) {
  const { form, submit, preview } = useCashInForm({ accountId, usedThisMonth, cashIn, onSaved });
  const {
    register,
    formState: { errors, isSubmitting },
  } = form;
  const id = cashIn?.id ?? "new";

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 text-foreground sm:grid-cols-2">
      <div className="space-y-2">
        <Label htmlFor={`amount-${id}`}>Amount (₱)</Label>
        <Input
          id={`amount-${id}`}
          type="number"
          inputMode="decimal"
          min={0}
          step="0.01"
          aria-invalid={!!errors.amount}
          {...register("amount", { valueAsNumber: true })}
        />
        <FieldError message={errors.amount?.message} />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`date-${id}`}>Date</Label>
        <Input id={`date-${id}`} type="date" max={todayInManila()} aria-invalid={!!errors.cashInDate} {...register("cashInDate")} />
        <FieldError message={errors.cashInDate?.message} />
      </div>
      <div className="space-y-2 sm:col-span-2">
        <Label htmlFor={`notes-${id}`}>Notes (optional)</Label>
        <Input id={`notes-${id}`} autoComplete="off" placeholder="e.g. 7-Eleven kiosk" aria-invalid={!!errors.notes} {...register("notes")} />
        <FieldError message={errors.notes?.message} />
      </div>
      {preview ? (
        <p
          role="status"
          className={cn(
            "text-sm font-medium sm:col-span-2",
            preview.reached ? "text-red-600 dark:text-red-400" : "text-emerald-600 dark:text-emerald-400",
          )}
        >
          {preview.excess > 0
            ? `Warning: this goes ${formatPeso(preview.excess)} over the free limit.`
            : preview.reached
              ? "This uses up the whole free limit for this month."
              : `${formatPeso(preview.remaining)} free will be left after this.`}
        </p>
      ) : null}
      <div className="flex justify-end sm:col-span-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="animate-spin" /> : null}
          {cashIn ? "Save changes" : "Add cash-in"}
        </Button>
      </div>
    </form>
  );
}
