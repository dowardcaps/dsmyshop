"use client";

import Link from "next/link";
import {
  Banknote,
  Check,
  ChevronDown,
  CircleMinus,
  CirclePlus,
  HandCoins,
  Receipt,
  ShoppingCart,
  Smartphone,
  Undo2,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useRecordFilters } from "@/hooks/use-record-filters";
import { recordsHrefFor } from "@/lib/records/filter-state";
import { RECORD_TABS, RECORD_TAB_LABELS, type RecordTab } from "@/lib/records/tabs";
import { cn } from "@/lib/utils";

const TAB_ICONS: Record<RecordTab, LucideIcon> = {
  sales: ShoppingCart,
  gcash: Smartphone,
  expenses: Receipt,
  debts: HandCoins,
  excess: CirclePlus,
  short: CircleMinus,
  reimbursement: Undo2,
  salary: Banknote,
};

/**
 * The record types as a dropdown button, so the table gets the full width.
 * Each one opens that table with the filters the browser remembers.
 */
export function RecordsTabs({ active }: { active: RecordTab }) {
  const { stored } = useRecordFilters();
  const ActiveIcon = TAB_ICONS[active];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="min-w-40 justify-between" aria-label={`Record type: ${RECORD_TAB_LABELS[active]}`}>
          <span className="flex items-center gap-2">
            <ActiveIcon aria-hidden />
            {RECORD_TAB_LABELS[active]}
          </span>
          <ChevronDown aria-hidden />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-52">
        {RECORD_TABS.map((tab) => {
          const isActive = tab === active;
          const Icon = TAB_ICONS[tab];
          return (
            <DropdownMenuItem key={tab} asChild className={cn(isActive && "bg-accent font-medium text-accent-foreground")}>
              <Link href={recordsHrefFor(stored, tab)} scroll={false} aria-current={isActive ? "page" : undefined}>
                <Icon aria-hidden />
                {RECORD_TAB_LABELS[tab]}
                {isActive ? <Check className="ml-auto" aria-hidden /> : null}
              </Link>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
