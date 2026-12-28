import { z } from "zod";

import { todayInManila } from "@/lib/dates";
import { normalizeMobile } from "@/lib/kiosk/limit";
import { dateString, moneyAmount } from "@/lib/validation/shared";

export const gcashAccountInputSchema = z.object({
  name: z.string().trim().min(1, "Enter the account name").max(60, "Max 60 characters"),
  mobileNumber: z
    .string()
    .trim()
    .refine((value) => /^09\d{9}$/.test(normalizeMobile(value)), "Enter an 11-digit number starting with 09"),
  notes: z.string().trim().max(200, "Max 200 characters"),
});

export const cashInInputSchema = z.object({
  cashInDate: dateString.refine((value) => value <= todayInManila(), "The date cannot be in the future"),
  amount: moneyAmount("Enter an amount").min(0.01, "Amount must be more than zero"),
  notes: z.string().trim().max(200, "Max 200 characters"),
});

export type GcashAccountInput = z.infer<typeof gcashAccountInputSchema>;
export type CashInInput = z.infer<typeof cashInInputSchema>;
