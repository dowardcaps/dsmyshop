"use server";

import { revalidatePath } from "next/cache";

import { actionFailure } from "@/lib/actions/helpers";
import type { ActionResult } from "@/lib/actions/types";
import { requireUser } from "@/lib/auth/require-user";
import { createAccount, createCashIn, deleteAccount, deleteCashIn, updateAccount, updateCashIn } from "@/lib/kiosk/service";
import { cashInInputSchema, gcashAccountInputSchema } from "@/lib/validation/kiosk";

const INVALID = { ok: false, error: "Please check the highlighted fields." } as const;

/** Refreshes the card list and every account page. */
function refresh() {
  revalidatePath("/kiosk", "layout");
}

async function run(work: () => Promise<unknown>, fallback: string): Promise<ActionResult> {
  try {
    await work();
    refresh();
    return { ok: true, data: undefined };
  } catch (error) {
    return actionFailure(error, fallback);
  }
}

export async function createAccountAction(input: unknown): Promise<ActionResult> {
  const user = await requireUser();
  const parsed = gcashAccountInputSchema.safeParse(input);
  if (!parsed.success) return INVALID;
  return run(() => createAccount(user.id, parsed.data), "Could not save the account. Please try again.");
}

export async function updateAccountAction(id: string, input: unknown): Promise<ActionResult> {
  const user = await requireUser();
  const parsed = gcashAccountInputSchema.safeParse(input);
  if (!parsed.success) return INVALID;
  return run(() => updateAccount(user.id, id, parsed.data), "Could not update the account. Please try again.");
}

export async function deleteAccountAction(id: string): Promise<ActionResult> {
  const user = await requireUser();
  return run(() => deleteAccount(user.id, id), "Could not delete the account. Please try again.");
}

export async function createCashInAction(accountId: string, input: unknown): Promise<ActionResult> {
  const user = await requireUser();
  const parsed = cashInInputSchema.safeParse(input);
  if (!parsed.success) return INVALID;
  return run(() => createCashIn(user.id, accountId, parsed.data), "Could not save the cash-in. Please try again.");
}

export async function updateCashInAction(id: string, input: unknown): Promise<ActionResult> {
  const user = await requireUser();
  const parsed = cashInInputSchema.safeParse(input);
  if (!parsed.success) return INVALID;
  return run(() => updateCashIn(user.id, id, parsed.data), "Could not update the cash-in. Please try again.");
}

export async function deleteCashInAction(id: string): Promise<ActionResult> {
  const user = await requireUser();
  return run(() => deleteCashIn(user.id, id), "Could not delete the cash-in. Please try again.");
}
