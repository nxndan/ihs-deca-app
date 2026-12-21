import type { Metadata } from "next";
import { Clock, Wallet } from "lucide-react";
import { MenuBrowser } from "@/components/menu-browser";
import { MARKET_INFO } from "@/data/menu";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The Knights' Market menu: snacks, drinks, and merch with current prices, hours, and payment options.",
};

export default function MenuPage() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <header className="page-head !mb-0">
        <h1 className="page-title">Knights&apos; Market</h1>
        <p className="page-lede">
          Snacks, drinks, and merch from the chapter&apos;s student-run store.
        </p>
      </header>

      {/* Hours + payment info */}
      <div className="grid gap-10 sm:grid-cols-2">
        <div>
          <h2 className="section-title flex items-center gap-2 border-b border-border pb-3">
            <Clock className="h-5 w-5 text-royal-bright" />
            Hours
          </h2>
          <ul className="mt-4 space-y-2">
            {MARKET_INFO.hours.map((h) => (
              <li
                key={h.days}
                className="flex items-center justify-between gap-4 text-sm"
              >
                <span className="text-muted-foreground">{h.days}</span>
                <span className="font-medium">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="section-title flex items-center gap-2 border-b border-border pb-3">
            <Wallet className="h-5 w-5 text-royal-bright" />
            Payment
          </h2>
          <ul className="mt-4 space-y-2">
            {MARKET_INFO.payments.map((p) => (
              <li
                key={p}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Filterable menu */}
      <MenuBrowser />
    </div>
  );
}
