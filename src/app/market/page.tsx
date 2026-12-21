import {
  DAYS,
  SHIFTS,
  CAPACITY,
  capacityFor,
  MANAGER_CAPACITY,
  shiftClosed,
  dayData,
  getSignups,
  getClosed,
  type ShiftData,
} from "./lib";
import { handleVolunteerSignup } from "./actions";
import { ManagerSignup } from "@/components/market/manager-signup";
import { SignupRow } from "@/components/market/signup-row";
import { ResetWeekButton } from "@/components/market/reset-week";

// Always fetch the latest signup state on every request.
export const dynamic = "force-dynamic";

// ------------------------------------------------------------------
// Inline icons (no external icon libraries)
// ------------------------------------------------------------------
function LockIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="4.5" y="10.5" width="15" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 10.5V7a4 4 0 1 1 8 0v3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function PlusIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
function SunIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
function MoonIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function CartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 4h2l2.2 11a1.5 1.5 0 0 0 1.5 1.2h8.1a1.5 1.5 0 0 0 1.5-1.2L21 7H6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="20" r="1.3" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="20" r="1.3" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function shiftIcon(id: string) {
  if (id === "morning") return SunIcon;
  if (id === "afternoon") return MoonIcon;
  return CartIcon;
}

// ------------------------------------------------------------------
// Shift panel — volunteers (prominent) + managers (compact)
// ------------------------------------------------------------------
function ShiftPanel({
  day,
  shift,
  data,
  isClosed,
}: {
  day: string;
  shift: { id: string; label: string; time: string };
  data: ShiftData;
  isClosed: boolean;
}) {
  const Icon = shiftIcon(shift.id);
  const cap = capacityFor(shift.id);
  const volFilled = Math.min(data.volunteers.length, cap);
  const volFull = volFilled >= cap;
  const mgrFilled = Math.min(data.managers.length, MANAGER_CAPACITY);
  const mgrFull = mgrFilled >= MANAGER_CAPACITY;

  return (
    <div
      className={[
        "flex flex-col rounded-lg border border-border bg-surface-1 p-4",
        isClosed ? "opacity-60" : "",
      ].join(" ")}
    >
      {/* Shift header */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
            <Icon className="h-4 w-4 shrink-0 text-royal-bright" />
            {shift.label}
          </div>
          <div className="mt-0.5 whitespace-nowrap text-[11px] text-muted-foreground">
            {shift.time}
          </div>
        </div>
        {isClosed ? (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-surface-2 px-2 py-0.5 text-xs font-semibold text-muted-foreground">
            <LockIcon className="h-3 w-3" />
            Closed
          </span>
        ) : volFull ? (
          <span className="shrink-0 rounded-full border border-royal bg-royal/15 px-2 py-0.5 text-xs font-semibold text-foreground">
            Full {cap}/{cap}
          </span>
        ) : (
          <span className="shrink-0 rounded-full border border-border bg-surface-2 px-2 py-0.5 text-xs font-semibold text-muted-foreground">
            {volFilled}/{cap}
          </span>
        )}
      </div>

      {/* Volunteer slots */}
      <ul className="mt-3 space-y-2">
        {Array.from({ length: cap }).map((_, i) => {
          const s = data.volunteers[i];
          if (s && !isClosed) {
            return (
              <SignupRow
                key={i}
                day={day}
                shift={shift.id}
                shiftLabel={shift.label}
                role="volunteer"
                variant="volunteer"
                index={i}
                name={s.name}
              />
            );
          }
          return (
            <li
              key={i}
              className="flex items-center gap-2 rounded-xl border border-dashed border-border px-3 py-2 text-sm text-muted-foreground/80"
            >
              <span className="h-5 w-5 shrink-0 rounded-full border border-dashed border-border-strong" />
              {isClosed ? "—" : "Open slot"}
            </li>
          );
        })}
      </ul>

      {/* Volunteer action */}
      <div className="mt-3">
        {isClosed ? (
          <p className="rounded-xl border border-border bg-surface-1 px-3 py-2 text-center text-[11px] text-muted-foreground/80">
            Slot closed
          </p>
        ) : volFull ? (
          <p className="rounded-xl border border-border bg-surface-1 px-3 py-2 text-center text-[11px] text-muted-foreground/80">
            Shift filled
          </p>
        ) : (
          <details className="group/su">
            <summary className="flex w-full cursor-pointer list-none items-center justify-center gap-2 rounded-xl border border-border bg-surface-2 px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-royal hover:bg-surface-2 [&::-webkit-details-marker]:hidden">
              <PlusIcon className="h-4 w-4 transition-transform group-open/su:rotate-45" />
              Sign Up
            </summary>

            <form action={handleVolunteerSignup} className="mt-3 space-y-2">
              <input type="hidden" name="day" value={day} />
              <input type="hidden" name="shift" value={shift.id} />
              <input
                name="name"
                type="text"
                required
                placeholder="Full Name"
                autoComplete="name"
                className="w-full rounded-xl border border-border bg-background px-4 py-2 text-sm text-foreground outline-none transition-colors focus:border-royal"
              />
              <input
                name="email"
                type="email"
                required
                placeholder="Email"
                autoComplete="email"
                className="w-full rounded-xl border border-border bg-background px-4 py-2 text-sm text-foreground outline-none transition-colors focus:border-royal"
              />
              <button
                type="submit"
                className="w-full rounded-xl border border-royal bg-royal/15 px-4 py-2 text-sm font-semibold text-foreground transition-all hover:border-royal hover:bg-royal/15"
              >
                Claim Slot
              </button>
            </form>
          </details>
        )}
      </div>

      {/* Managers — compact / inconspicuous */}
      <div className="mt-4 border-t border-border pt-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground/80">
            Managers
          </span>
          {!isClosed && (
            <span className="text-xs font-medium text-muted-foreground/80">
              {mgrFilled}/{MANAGER_CAPACITY}
            </span>
          )}
        </div>

        <ul className="mt-2 space-y-1.5">
          {Array.from({ length: MANAGER_CAPACITY }).map((_, i) => {
            const m = data.managers[i];
            if (m && !isClosed) {
              return (
                <SignupRow
                  key={i}
                  day={day}
                  shift={shift.id}
                  shiftLabel={shift.label}
                  role="manager"
                  variant="manager"
                  index={i}
                  name={m.name}
                />
              );
            }
            return (
              <li
                key={i}
                className="flex items-center gap-1.5 rounded-lg border border-dashed border-white/[0.08] px-2.5 py-1 text-xs text-muted-foreground/80"
              >
                <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-dashed border-border" />
                {isClosed ? "—" : "Open manager slot"}
              </li>
            );
          })}
        </ul>

        {!isClosed && !mgrFull && (
          <div className="mt-2">
            <ManagerSignup day={day} shiftId={shift.id} />
          </div>
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// Page
// ------------------------------------------------------------------
export default async function MarketPage() {
  const data = await getSignups();
  const closed = await getClosed();

  return (
    <div className="mx-auto max-w-6xl">
      {/* Header */}
      <header className="page-head flex flex-wrap items-end justify-between gap-6">
        <div>
            <h1 className="page-title">Knights Market shifts</h1>
            <p className="page-lede">
              Volunteer at the Knights Market. Each shift needs{" "}
              <span className="text-foreground">
                {CAPACITY} volunteers ({capacityFor("morning")} in the morning) +{" "}
                {MANAGER_CAPACITY} officers
              </span>
              . Claim an open slot below.
            </p>
        </div>
        <ResetWeekButton days={[...DAYS]} shifts={SHIFTS} closed={closed} />
      </header>

      {/* Day cards — one per row, three shifts across on wide screens */}
      <div className="grid grid-cols-1 gap-12">
        {DAYS.map((day) => {
          const dd = dayData(data[day]);
          const dayFullyClosed = SHIFTS.every((sh) =>
            shiftClosed(closed, day, sh.id)
          );

          return (
            <div key={day}>
              {/* Main card */}
              <section
                className={[
                  "@container flex flex-col",
                  dayFullyClosed
                    ? "opacity-70"
                    : "",
                ].join(" ")}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="section-title">{day}</h2>
                  {dayFullyClosed && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-2 px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                      <LockIcon className="h-3 w-3" />
                      Closed
                    </span>
                  )}
                </div>

                {/* Shifts */}
                <div className="mt-4 grid gap-3 @md:grid-cols-2 @2xl:grid-cols-3">
                  {SHIFTS.map((sh) => (
                    <ShiftPanel
                      key={sh.id}
                      day={day}
                      shift={sh}
                      data={dd[sh.id]}
                      isClosed={shiftClosed(closed, day, sh.id)}
                    />
                  ))}
                </div>
              </section>
            </div>
          );
        })}
      </div>

      <p className="mt-8 text-center text-xs text-muted-foreground/80">
        Your email is shared only with the store managers, never shown publicly.
      </p>
    </div>
  );
}
