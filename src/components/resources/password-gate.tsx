"use client";

import { useActionState } from "react";
import { unlockCluster } from "@/app/resources/actions";

type UnlockState = { error: string | null };

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <rect x="4.5" y="10.5" width="15" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 10.5V7a4 4 0 1 1 8 0v3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function PasswordGate({ slug, title }: { slug: string; title: string }) {
  const [state, formAction, pending] = useActionState<UnlockState, FormData>(
    unlockCluster,
    { error: null }
  );

  return (
    <div className="mx-auto max-w-md">
      <div className="rounded-lg border border-border bg-surface-1 p-8">
        <span className="grid h-11 w-11 place-items-center rounded-md border border-border-strong text-royal-bright">
          <LockIcon />
        </span>
        <h1 className="mt-5 text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-[0.9375rem] text-muted-foreground">
          Enter the {title} password to see these resources.
        </p>

        <form action={formAction} className="mt-6 space-y-3 text-left">
          <input type="hidden" name="slug" value={slug} />
          <input
            name="password"
            type="password"
            required
            autoFocus
            placeholder="Enter password"
            aria-label="Password"
            className="field"
          />
          {state.error && (
            <p className="text-sm text-destructive">{state.error}</p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="btn-primary h-11 w-full"
          >
            {pending ? "Checking…" : "Unlock"}
          </button>
        </form>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">
        Don&apos;t have the password? Ask an officer or Mr. Chiles.
      </p>
    </div>
  );
}
