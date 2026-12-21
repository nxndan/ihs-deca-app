import type { Metadata } from "next";
import { RecForm } from "@/components/rec-form";

export const metadata: Metadata = {
  title: "LOR Request",
  description:
    "Request a Letter of Recommendation from Mr. Chiles. The more detail you provide, the stronger your letter.",
};

const RESUME_MAILTO =
  "mailto:chilesj@friscoisd.org?subject=Resume%20For%20Letter%20of%20Recommendation&body=Please%20see%20attached.";

export default function RecPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      {/* Header */}
      <header className="page-head !mb-0">
        <h1 className="page-title">Letter of recommendation request</h1>
        <p className="page-lede">
          We know it looks long, but the more information you provide, the better
          your letter will be. Not all fields are required. The higher the
          quality of the information, the better the work product he can produce,
          so please put some thought into your answers. This is your future, and
          there are few things in life more important than a quality education.
        </p>
        <p className="page-lede !mt-3">
          Please also send your educational résumé and/or vitae to{" "}
          <a
            href={RESUME_MAILTO}
            className="font-medium text-foreground underline decoration-royal-bright underline-offset-4"
          >
            Mr. Chiles via email
          </a>
          .
        </p>
      </header>

      {/* Form */}
      <RecForm />
    </div>
  );
}
