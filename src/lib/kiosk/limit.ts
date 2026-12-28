import { FREE_CASH_IN_LIMIT } from "@/lib/kiosk/constants";

export interface LimitStatus {
  /** Cashed in this month, in pesos. */
  used: number;
  /** Still free to cash in this month. Never below 0. */
  remaining: number;
  /** Amount above the limit. 0 when within it. */
  excess: number;
  /** True once nothing free is left (used >= limit): the card turns red. */
  reached: boolean;
  /** 0-100, for the progress bar. */
  percent: number;
}

/** Works in centavos so that decimals never drift. */
export function limitStatus(used: number): LimitStatus {
  const limitCents = FREE_CASH_IN_LIMIT * 100;
  const usedCents = Math.round(used * 100);
  return {
    used: usedCents / 100,
    remaining: Math.max(0, limitCents - usedCents) / 100,
    excess: Math.max(0, usedCents - limitCents) / 100,
    reached: usedCents >= limitCents,
    percent: Math.min(100, Math.floor((usedCents / limitCents) * 100)),
  };
}

/** "2026-12-28" -> "2026-12" */
export const monthKey = (date: string): string => date.slice(0, 7);

/** "2026-12" -> "December 2026" */
export function monthLabel(month: string): string {
  return new Intl.DateTimeFormat("en-PH", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${month}-01T00:00:00.000Z`),
  );
}

/** "09171234567" -> "0917 123 4567" */
export function formatMobile(number: string): string {
  return number.replace(/^(\d{4})(\d{3})(\d{4})$/, "$1 $2 $3");
}

/** Accepts spaces, dashes and +63, returns 09XXXXXXXXX (or the cleaned text if it is not a PH mobile). */
export function normalizeMobile(value: string): string {
  return value.replace(/[\s()-]/g, "").replace(/^\+?63(?=9\d{9}$)/, "0");
}
