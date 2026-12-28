import "server-only";

import { db } from "@/lib/db";
import { parseDateInput, toDateInputValue, todayInManila } from "@/lib/dates";
import { limitStatus, monthKey, type LimitStatus } from "@/lib/kiosk/limit";

export interface GcashAccountSummary {
  id: string;
  name: string;
  mobileNumber: string;
  notes: string | null;
  /** Status for the current month in Asia/Manila. */
  status: LimitStatus;
}

export interface CashInRow {
  id: string;
  /** YYYY-MM-DD */
  cashInDate: string;
  amount: number;
  notes: string | null;
}

export interface CashInMonth {
  /** YYYY-MM */
  month: string;
  total: number;
  rows: CashInRow[];
}

export interface GcashAccountDetail extends GcashAccountSummary {
  currentMonth: CashInMonth;
  /** Older months, newest first. */
  pastMonths: CashInMonth[];
}

/** First day of this month and of the next one. */
function currentMonthRange() {
  const start = parseDateInput(`${monthKey(todayInManila())}-01`);
  const end = new Date(start);
  end.setUTCMonth(end.getUTCMonth() + 1);
  return { start, end };
}

export async function listAccounts(userId: string): Promise<GcashAccountSummary[]> {
  const { start, end } = currentMonthRange();
  const accounts = await db.gcashAccount.findMany({
    where: { userId },
    orderBy: [{ name: "asc" }, { createdAt: "asc" }],
    include: { cashIns: { where: { cashInDate: { gte: start, lt: end } }, select: { amount: true } } },
  });

  return accounts.map((account) => ({
    id: account.id,
    name: account.name,
    mobileNumber: account.mobileNumber,
    notes: account.notes,
    status: limitStatus(account.cashIns.reduce((cents, c) => cents + Math.round(c.amount.toNumber() * 100), 0) / 100),
  }));
}

function groupByMonth(rows: CashInRow[]): CashInMonth[] {
  const months = new Map<string, CashInRow[]>();
  for (const row of rows) {
    const key = monthKey(row.cashInDate);
    months.set(key, [...(months.get(key) ?? []), row]);
  }
  return [...months].map(([month, monthRows]) => ({
    month,
    total: monthRows.reduce((cents, r) => cents + Math.round(r.amount * 100), 0) / 100,
    rows: monthRows,
  }));
}

export async function getAccount(userId: string, id: string): Promise<GcashAccountDetail | null> {
  const account = await db.gcashAccount.findFirst({
    where: { id, userId },
    include: { cashIns: { orderBy: [{ cashInDate: "desc" }, { createdAt: "desc" }] } },
  });
  if (!account) return null;

  const months = groupByMonth(
    account.cashIns.map((c) => ({
      id: c.id,
      cashInDate: toDateInputValue(c.cashInDate),
      amount: c.amount.toNumber(),
      notes: c.notes,
    })),
  );
  const thisMonth = monthKey(todayInManila());
  const currentMonth = months.find((m) => m.month === thisMonth) ?? { month: thisMonth, total: 0, rows: [] };

  return {
    id: account.id,
    name: account.name,
    mobileNumber: account.mobileNumber,
    notes: account.notes,
    status: limitStatus(currentMonth.total),
    currentMonth,
    pastMonths: months.filter((m) => m.month !== thisMonth),
  };
}
