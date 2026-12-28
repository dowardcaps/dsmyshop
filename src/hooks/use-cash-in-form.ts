"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { createCashInAction, updateCashInAction } from "@/lib/actions/kiosk";
import { todayInManila } from "@/lib/dates";
import { limitStatus, monthKey, type LimitStatus } from "@/lib/kiosk/limit";
import type { CashInRow } from "@/lib/kiosk/queries";
import { cashInInputSchema, type CashInInput } from "@/lib/validation/kiosk";

interface UseCashInFormOptions {
  accountId: string;
  /** Total already cashed in this month, used for the preview. */
  usedThisMonth: number;
  /** When set, the form edits this record. */
  cashIn?: CashInRow;
  onSaved?: () => void;
}

const toValues = (cashIn?: CashInRow): CashInInput => ({
  cashInDate: cashIn?.cashInDate ?? todayInManila(),
  // "" (not undefined) so that reset() really empties the input after saving.
  amount: cashIn?.amount ?? ("" as unknown as number),
  notes: cashIn?.notes ?? "",
});

export function useCashInForm({ accountId, usedThisMonth, cashIn, onSaved }: UseCashInFormOptions) {
  const router = useRouter();
  const form = useForm<CashInInput>({ resolver: zodResolver(cashInInputSchema), defaultValues: toValues(cashIn) });
  const [amount, date] = useWatch({ control: form.control, name: ["amount", "cashInDate"] });

  // What this month will look like after saving. Null when there is nothing to preview.
  const thisMonth = monthKey(todayInManila());
  let preview: LimitStatus | null = null;
  if (Number.isFinite(amount) && amount > 0 && date && monthKey(date) === thisMonth) {
    const replaced = cashIn && monthKey(cashIn.cashInDate) === thisMonth ? cashIn.amount : 0;
    preview = limitStatus(usedThisMonth - replaced + amount);
  }

  const submit = form.handleSubmit(async (values) => {
    const result = cashIn ? await updateCashInAction(cashIn.id, values) : await createCashInAction(accountId, values);
    if (!result.ok) {
      toast.error(result.error);
      return;
    }
    toast.success(cashIn ? "Cash-in updated." : "Cash-in saved.");
    if (!cashIn) form.reset(toValues());
    onSaved?.();
    router.refresh();
  });

  const resetForm = () => form.reset(toValues(cashIn));

  return { form, submit, preview, resetForm };
}
