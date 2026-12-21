import type { Metadata } from "next";
import { PrecompClusters } from "@/components/precomp/precomp-clusters";
import { PasswordGate } from "@/components/resources/password-gate";
import { isUnlocked } from "@/app/resources/_lib";

export const metadata: Metadata = {
  title: "Precomp Prep",
  description:
    "Precomp preparation resources for Independence DECA: vocab flashcards and past practice exams for every cluster.",
};

// Reads cookies to decide gate vs. content, so render per request.
export const dynamic = "force-dynamic";

export default async function PrecompPage() {
  const unlocked = await isUnlocked("precomp");

  if (!unlocked) {
    return <PasswordGate slug="precomp" title="Precomp" />;
  }

  return (
    <div className="mx-auto max-w-4xl">
      <header className="page-head">
        <h1 className="page-title">Precomp prep</h1>
        <p className="page-lede">
          Pick your cluster to open its flashcards and practice exams.
        </p>
        <p className="mt-3 text-[0.9375rem] font-semibold text-foreground">
          Do not share the password or any material on this page.
        </p>
      </header>

      <PrecompClusters />
    </div>
  );
}
