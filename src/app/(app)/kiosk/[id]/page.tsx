import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Pencil } from "lucide-react";

import { AccountDialog } from "@/components/kiosk/account-dialog";
import { CashInForm } from "@/components/kiosk/cash-in-form";
import { CashInTable } from "@/components/kiosk/cash-in-table";
import { LimitMeter, StatusBadge } from "@/components/kiosk/limit-meter";
import { PageHeader } from "@/components/layout/page-header";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { deleteAccountAction } from "@/lib/actions/kiosk";
import { requireUser } from "@/lib/auth/require-user";
import { formatPeso } from "@/lib/format";
import { KIOSK_THEME } from "@/lib/kiosk/constants";
import { formatMobile, limitStatus, monthLabel } from "@/lib/kiosk/limit";
import { getAccount } from "@/lib/kiosk/queries";

export const metadata = { title: "GCash account | DS Finance" };

export default async function KioskAccountPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const account = await getAccount(user.id, id);
  if (!account) notFound();

  const { status, currentMonth, pastMonths } = account;

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm" className="-ml-3">
        <Link href="/kiosk">
          <ArrowLeft /> Back to accounts
        </Link>
      </Button>

      <PageHeader
        title={account.name}
        description={[formatMobile(account.mobileNumber), account.notes].filter(Boolean).join(" · ")}
        actions={
          <>
            <AccountDialog account={{ id: account.id, name: account.name, mobileNumber: account.mobileNumber, notes: account.notes }}>
              <Button variant="outline">
                <Pencil /> Edit
              </Button>
            </AccountDialog>
            <ConfirmDeleteButton
              action={deleteAccountAction.bind(null, account.id)}
              title="Delete this account?"
              description={`"${account.name}" and all of its cash-in history will be permanently removed.`}
              successMessage={`Deleted ${account.name}.`}
              confirmLabel="Delete account"
              redirectTo="/kiosk"
              dialogClassName={KIOSK_THEME}
            />
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>{monthLabel(currentMonth.month)}</CardTitle>
            <StatusBadge status={status} />
          </CardHeader>
          <CardContent>
            <LimitMeter status={status} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>New cash-in</CardTitle>
          </CardHeader>
          <CardContent>
            <CashInForm accountId={account.id} usedThisMonth={status.used} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>This month&apos;s history</CardTitle>
        </CardHeader>
        <CardContent>
          {currentMonth.rows.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">No cash-ins recorded this month.</p>
          ) : (
            <CashInTable accountId={account.id} usedThisMonth={status.used} rows={currentMonth.rows} />
          )}
        </CardContent>
      </Card>

      {pastMonths.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Previous months</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {pastMonths.map((month) => (
              <details key={month.month} className="rounded-lg border px-4 py-3">
                <summary className="cursor-pointer text-sm font-medium">
                  {monthLabel(month.month)} · {formatPeso(month.total)}
                  {limitStatus(month.total).excess > 0 ? <span className="ml-2 text-red-600 dark:text-red-400">Over limit</span> : null}
                </summary>
                <div className="pt-3">
                  <CashInTable accountId={account.id} usedThisMonth={status.used} rows={month.rows} />
                </div>
              </details>
            ))}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
