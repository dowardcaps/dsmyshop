import Link from "next/link";

import { LimitMeter, StatusBadge } from "@/components/kiosk/limit-meter";
import { formatMobile } from "@/lib/kiosk/limit";
import type { GcashAccountSummary } from "@/lib/kiosk/queries";
import { cn } from "@/lib/utils";

/** The whole card is a link to the account, where cash-ins are recorded. */
export function AccountCard({ account }: { account: GcashAccountSummary }) {
  return (
    <Link
      href={`/kiosk/${account.id}`}
      className={cn(
        "block space-y-4 rounded-xl border border-t-4 bg-card p-5 text-card-foreground shadow-sm outline-none transition hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-[3px] focus-visible:ring-ring/50",
        account.status.reached ? "border-t-red-600" : "border-t-emerald-600",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate font-semibold">{account.name}</h2>
          <p className="text-sm tabular-nums text-muted-foreground">{formatMobile(account.mobileNumber)}</p>
        </div>
        <StatusBadge status={account.status} />
      </div>
      <LimitMeter status={account.status} />
    </Link>
  );
}
