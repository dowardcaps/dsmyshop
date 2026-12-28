# Cash-In Limit tab (GCash kiosk tracker)

Tracks the free over-the-counter / kiosk cash-in of each GCash account: **₱8,000 per calendar month**, resetting on the 1st (Asia/Manila).

## Rules
- Green **Available**: less than ₱8,000 cashed in this month.
- Red **Limit reached**: exactly ₱8,000 (nothing free left). Red **Over limit**: more than ₱8,000.
- The kiosk fee is not calculated or deducted here.
- Cash-ins here are separate from Records > GCash, so they never change sales, income or the wallet balance.
- Already cashed in earlier this month? Add it once as a cash-in so the remaining amount is right.
- Deleting an account also deletes its cash-in history.

## Code
- `lib/kiosk/` (limit rules, queries, service), `lib/actions/kiosk.ts`, `lib/validation/kiosk.ts`
- `hooks/use-gcash-account-form.ts`, `hooks/use-cash-in-form.ts`
- `components/kiosk/`, `app/(app)/kiosk/`
- Change the limit in `lib/kiosk/constants.ts`.

## Database
New tables `GcashAccount` and `GcashCashIn`. Apply to Neon with `npm run db:deploy`.
