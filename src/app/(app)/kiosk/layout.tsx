import { KIOSK_THEME } from "@/lib/kiosk/constants";

export default function KioskLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${KIOSK_THEME} min-h-full rounded-2xl bg-background p-4 text-foreground sm:p-6`}>{children}</div>;
}
