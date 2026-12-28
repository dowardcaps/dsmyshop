import { formatPeso } from "@/lib/format";
import { FREE_CASH_IN_LIMIT } from "@/lib/kiosk/constants";
import type { LimitStatus } from "@/lib/kiosk/limit";
import { cn } from "@/lib/utils";

/** Green while there is free cash-in left, red once the limit is reached. */
export function StatusBadge({ status }: { status: LimitStatus }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        status.reached
          ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300"
          : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
      )}
    >
      <span aria-hidden className={cn("size-2 rounded-full", status.reached ? "bg-red-600" : "bg-emerald-600")} />
      {status.excess > 0 ? "Over limit" : status.reached ? "Limit reached" : "Available"}
    </span>
  );
}

export function LimitMeter({ status }: { status: LimitStatus }) {
  return (
    <div className="space-y-2">
      <div>
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Free cash-in left this month</p>
        <p
          className={cn(
            "text-3xl font-bold tabular-nums",
            status.reached ? "text-red-600 dark:text-red-400" : "text-emerald-600 dark:text-emerald-400",
          )}
        >
          {formatPeso(status.remaining)}
        </p>
      </div>
      <div
        role="progressbar"
        aria-label="Share of the monthly free limit used"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={status.percent}
        className="h-2.5 overflow-hidden rounded-full bg-muted"
      >
        <div
          className={cn("h-full rounded-full transition-[width]", status.reached ? "bg-red-600" : "bg-emerald-600")}
          style={{ width: `${status.percent}%` }}
        />
      </div>
      <p className="text-sm text-muted-foreground tabular-nums">
        {formatPeso(status.used)} of {formatPeso(FREE_CASH_IN_LIMIT)} used
        {status.excess > 0 ? ` · ${formatPeso(status.excess)} over` : ""}
      </p>
    </div>
  );
}
