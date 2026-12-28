import {
  Boxes,
  CalendarDays,
  Calculator,
  LayoutDashboard,
  TableProperties,
  FileBarChart,
  Settings,
  Smartphone,
  TrendingUp,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  /** Other route prefixes that belong to this item (it stays highlighted on them). */
  alsoActiveOn?: readonly string[];
}

export const NAV_ITEMS: readonly NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Performance", href: "/performance", icon: TrendingUp },
  { title: "POS", href: "/transactions", icon: Calculator },
  { title: "Records", href: "/records", icon: TableProperties, alsoActiveOn: ["/sales", "/gcash", "/expenses", "/debts"] },
  { title: "Cash-In Limit", href: "/kiosk", icon: Smartphone },
  { title: "Inventory", href: "/inventory", icon: Boxes },
  { title: "Calendar", href: "/calendar", icon: CalendarDays },
  { title: "Reports", href: "/reports", icon: FileBarChart },
  // Covers /tools and the embedded /tools/<slug> pages (prefix match keeps it highlighted).
  { title: "Tools", href: "/tools", icon: Wrench },
  { title: "Settings", href: "/settings", icon: Settings },
];
