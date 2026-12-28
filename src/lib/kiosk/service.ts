import "server-only";

import { Prisma } from "@/generated/prisma/client";
import { db } from "@/lib/db";
import { parseDateInput } from "@/lib/dates";
import { ServiceError } from "@/lib/errors";
import { normalizeMobile } from "@/lib/kiosk/limit";
import type { CashInInput, GcashAccountInput } from "@/lib/validation/kiosk";

/** An expected, user-presentable failure (not found, number already used). */
export class KioskServiceError extends ServiceError {}

const accountNotFound = () => new KioskServiceError("Account not found.");
const cashInNotFound = () => new KioskServiceError("Cash-in record not found.");

function toAccountData(input: GcashAccountInput) {
  return { name: input.name, mobileNumber: normalizeMobile(input.mobileNumber), notes: input.notes || null };
}

function toCashInData(input: CashInInput) {
  return {
    cashInDate: parseDateInput(input.cashInDate),
    amount: new Prisma.Decimal(input.amount.toFixed(2)),
    notes: input.notes || null,
  };
}

function rethrowDuplicate(error: unknown): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
    throw new KioskServiceError("You already added that GCash number.");
  }
  throw error;
}

export async function createAccount(userId: string, input: GcashAccountInput): Promise<string> {
  try {
    const created = await db.gcashAccount.create({ data: { userId, ...toAccountData(input) }, select: { id: true } });
    return created.id;
  } catch (error) {
    rethrowDuplicate(error);
  }
}

export async function updateAccount(userId: string, id: string, input: GcashAccountInput): Promise<void> {
  try {
    const { count } = await db.gcashAccount.updateMany({ where: { id, userId }, data: toAccountData(input) });
    if (count === 0) throw accountNotFound();
  } catch (error) {
    rethrowDuplicate(error);
  }
}

/** Also removes the account's cash-in history (database cascade). */
export async function deleteAccount(userId: string, id: string): Promise<void> {
  const { count } = await db.gcashAccount.deleteMany({ where: { id, userId } });
  if (count === 0) throw accountNotFound();
}

export async function createCashIn(userId: string, accountId: string, input: CashInInput): Promise<string> {
  const account = await db.gcashAccount.findFirst({ where: { id: accountId, userId }, select: { id: true } });
  if (!account) throw accountNotFound();
  const created = await db.gcashCashIn.create({ data: { accountId, ...toCashInData(input) }, select: { id: true } });
  return created.id;
}

export async function updateCashIn(userId: string, id: string, input: CashInInput): Promise<void> {
  const { count } = await db.gcashCashIn.updateMany({ where: { id, account: { userId } }, data: toCashInData(input) });
  if (count === 0) throw cashInNotFound();
}

export async function deleteCashIn(userId: string, id: string): Promise<void> {
  const { count } = await db.gcashCashIn.deleteMany({ where: { id, account: { userId } } });
  if (count === 0) throw cashInNotFound();
}
