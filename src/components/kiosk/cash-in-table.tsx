"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";

import { CashInForm } from "@/components/kiosk/cash-in-form";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { deleteCashInAction } from "@/lib/actions/kiosk";
import { parseDateInput } from "@/lib/dates";
import { formatDate, formatPeso } from "@/lib/format";
import { KIOSK_THEME } from "@/lib/kiosk/constants";
import type { CashInRow } from "@/lib/kiosk/queries";

interface CashInTableProps {
  accountId: string;
  usedThisMonth: number;
  rows: CashInRow[];
}

function EditCashInDialog({ accountId, usedThisMonth, cashIn }: { accountId: string; usedThisMonth: number; cashIn: CashInRow }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={`Edit cash-in of ${formatPeso(cashIn.amount)}`}>
          <Pencil />
        </Button>
      </DialogTrigger>
      <DialogContent className={KIOSK_THEME}>
        <DialogHeader className="text-foreground">
          <DialogTitle>Edit cash-in</DialogTitle>
          <DialogDescription>Fix the amount, date or notes.</DialogDescription>
        </DialogHeader>
        <CashInForm accountId={accountId} usedThisMonth={usedThisMonth} cashIn={cashIn} onSaved={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

export function CashInTable({ accountId, usedThisMonth, rows }: CashInTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Date</TableHead>
          <TableHead className="text-right">Amount</TableHead>
          <TableHead className="hidden sm:table-cell">Notes</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id}>
            <TableCell>{formatDate(parseDateInput(row.cashInDate))}</TableCell>
            <TableCell className="text-right font-medium tabular-nums">{formatPeso(row.amount)}</TableCell>
            <TableCell className="hidden text-muted-foreground sm:table-cell">{row.notes ?? "—"}</TableCell>
            <TableCell>
              <div className="flex justify-end">
                <EditCashInDialog accountId={accountId} usedThisMonth={usedThisMonth} cashIn={row} />
                <ConfirmDeleteButton
                  action={deleteCashInAction.bind(null, row.id)}
                  title="Delete this cash-in?"
                  description={`${formatPeso(row.amount)} on ${formatDate(parseDateInput(row.cashInDate))} will be removed from the history.`}
                  successMessage="Cash-in deleted."
                  ariaLabel={`Delete cash-in of ${formatPeso(row.amount)}`}
                  iconOnly
                  dialogClassName={KIOSK_THEME}
                />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
