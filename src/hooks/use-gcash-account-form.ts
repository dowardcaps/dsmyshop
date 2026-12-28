"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { createAccountAction, updateAccountAction } from "@/lib/actions/kiosk";
import { gcashAccountInputSchema, type GcashAccountInput } from "@/lib/validation/kiosk";

export interface EditableAccount {
  id: string;
  name: string;
  mobileNumber: string;
  notes: string | null;
}

const toValues = (account?: EditableAccount): GcashAccountInput => ({
  name: account?.name ?? "",
  mobileNumber: account?.mobileNumber ?? "",
  notes: account?.notes ?? "",
});

/** Pass an account to edit it; omit to add a new one. */
export function useGcashAccountForm(account: EditableAccount | undefined, onSaved: () => void) {
  const router = useRouter();
  const form = useForm<GcashAccountInput>({
    resolver: zodResolver(gcashAccountInputSchema),
    defaultValues: toValues(account),
  });

  const submit = form.handleSubmit(async (values) => {
    const result = account ? await updateAccountAction(account.id, values) : await createAccountAction(values);
    if (!result.ok) {
      toast.error(result.error);
      return;
    }
    toast.success(account ? "Account updated." : "Account added.");
    onSaved();
    router.refresh();
  });

  /** Reload the saved values each time the dialog opens. */
  const resetForm = () => form.reset(toValues(account));

  return { form, submit, resetForm };
}
