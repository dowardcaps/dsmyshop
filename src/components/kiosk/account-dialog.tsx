"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

import { FieldError } from "@/components/kiosk/field-error";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useGcashAccountForm, type EditableAccount } from "@/hooks/use-gcash-account-form";
import { KIOSK_THEME } from "@/lib/kiosk/constants";

interface AccountDialogProps {
  /** Omit to add a new account. */
  account?: EditableAccount;
  /** The button that opens the dialog. */
  children: React.ReactNode;
}

export function AccountDialog({ account, children }: AccountDialogProps) {
  const [open, setOpen] = useState(false);
  const { form, submit, resetForm } = useGcashAccountForm(account, () => setOpen(false));
  const {
    register,
    formState: { errors, isSubmitting },
  } = form;

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) resetForm();
        setOpen(next);
      }}
    >
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className={KIOSK_THEME}>
        <form onSubmit={submit} noValidate className="grid gap-4 text-foreground">
          <DialogHeader>
            <DialogTitle>{account ? "Edit account" : "Add GCash account"}</DialogTitle>
            <DialogDescription>The account whose kiosk cash-in limit you want to track.</DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="account-name">Account name</Label>
            <Input id="account-name" autoComplete="off" placeholder="e.g. Shop GCash" aria-invalid={!!errors.name} {...register("name")} />
            <FieldError message={errors.name?.message} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="account-number">GCash number</Label>
            <Input
              id="account-number"
              type="tel"
              inputMode="tel"
              autoComplete="off"
              placeholder="09XX XXX XXXX"
              aria-invalid={!!errors.mobileNumber}
              {...register("mobileNumber")}
            />
            <FieldError message={errors.mobileNumber?.message} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="account-notes">Notes (optional)</Label>
            <Input id="account-notes" autoComplete="off" aria-invalid={!!errors.notes} {...register("notes")} />
            <FieldError message={errors.notes?.message} />
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="ghost" disabled={isSubmitting}>
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="animate-spin" /> : null}
              {account ? "Save changes" : "Add account"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
