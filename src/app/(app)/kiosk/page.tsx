import { Plus, Smartphone } from "lucide-react";

import { AccountCard } from "@/components/kiosk/account-card";
import { AccountDialog } from "@/components/kiosk/account-dialog";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth/require-user";
import { todayInManila } from "@/lib/dates";
import { formatPeso } from "@/lib/format";
import { FREE_CASH_IN_LIMIT } from "@/lib/kiosk/constants";
import { monthKey, monthLabel } from "@/lib/kiosk/limit";
import { listAccounts } from "@/lib/kiosk/queries";

export const metadata = { title: "Cash-In Limit | DS Finance" };

export default async function KioskPage() {
  const user = await requireUser();
  const accounts = await listAccounts(user.id);

  const addButton = (
    <AccountDialog>
      <Button>
        <Plus /> Add account
      </Button>
    </AccountDialog>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="GCash Cash-In Limit"
        description={`${monthLabel(monthKey(todayInManila()))} · ${formatPeso(FREE_CASH_IN_LIMIT)} free kiosk cash-in per account. Tap a card to record a cash-in.`}
        actions={addButton}
      />
      {accounts.length === 0 ? (
        <EmptyState
          icon={Smartphone}
          title="No GCash accounts yet"
          description="Add an account to see how much free cash-in it has left this month."
          action={addButton}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {accounts.map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}
        </div>
      )}
    </div>
  );
}
