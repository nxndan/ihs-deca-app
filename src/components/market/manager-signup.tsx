"use client";

import { useActionState } from "react";
import { handleManagerSignup } from "@/app/market/actions";

type State = { error: string | null };

const inputCls =
  "w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-foreground outline-none transition-colors focus:border-royal";

export function ManagerSignup({
  day,
  shiftId,
}: {
  day: string;
  shiftId: string;
}) {
  const [state, formAction, pending] = useActionState<State, FormData>(
    handleManagerSignup,
    { error: null }
  );

  return (
    <details className="group/mgr">
      <summary className="flex w-full cursor-pointer list-none items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-1 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-royal hover:text-foreground [&::-webkit-details-marker]:hidden">
        <span className="text-royal-bright transition-transform group-open/mgr:rotate-45">
          +
        </span>
        Manager sign-up
      </summary>

      <form action={formAction} className="mt-2 space-y-1.5">
        <input type="hidden" name="day" value={day} />
        <input type="hidden" name="shift" value={shiftId} />
        <input
          name="name"
          type="text"
          required
          placeholder="Full Name"
          autoComplete="name"
          className={inputCls}
        />
        <input
          name="email"
          type="email"
          required
          placeholder="Email"
          autoComplete="email"
          className={inputCls}
        />
        <input
          name="password"
          type="password"
          required
          placeholder="Manager password"
          className={inputCls}
        />
        {state.error && (
          <p className="text-[11px] font-medium text-destructive">
            {state.error}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-lg border border-royal bg-royal/15 px-3 py-1.5 text-xs font-semibold text-foreground transition-all hover:border-royal hover:bg-royal/15 disabled:opacity-70"
        >
          {pending ? "Checking…" : "Add manager"}
        </button>
      </form>
    </details>
  );
}
