import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Independence DECA: reach the officer team for general inquiries, membership, Knights Market, competition, and marketing.",
};

type Contact = { label?: string; emails: string[] };
type Group = {
  title: string;
  contacts: Contact[];
};

const GROUPS: Group[] = [
  {
    title: "General Inquiries",
    contacts: [{ emails: ["varnit.khare.254@k12.friscoisd.org"] }],
  },
  {
    title: "Membership Team",
    contacts: [
      {
        emails: [
          "venkatasailokesh.abburi.283@k12.friscoisd.org",
          "prisha.bhatia.490@k12.friscoisd.org",
        ],
      },
    ],
  },
  {
    title: "Knights Market / SBE Team",
    contacts: [
      {
        emails: [
          "nandan.ramaswamy.075@k12.friscoisd.org",
          "saianish.palleti.360@k12.friscoisd.org",
          "aaryan.sharma.708@k12.friscoisd.org",
        ],
      },
    ],
  },
  {
    title: "Competition Team",
    contacts: [
      {
        label: "General Competition Information",
        emails: ["janani.jayaraj.332@k12.friscoisd.org"],
      },
      {
        label: "Roleplay Competition Information",
        emails: [
          "krish.bhindi.221@k12.friscoisd.org",
          "janani.jayaraj.332@k12.friscoisd.org",
        ],
      },
      {
        label: "Principles Competition Information",
        emails: [
          "sreekar.mali.211@k12.friscoisd.org",
          "janani.jayaraj.332@k12.friscoisd.org",
        ],
      },
      {
        label: "Written Competition Information",
        emails: [
          "kavin.jaganathan.088@k12.friscoisd.org",
          "janani.jayaraj.332@k12.friscoisd.org",
        ],
      },
      {
        label: "Virtual Competition Information",
        emails: [
          "vaghulvallaban.srivallaban.042@k12.friscoisd.org",
          "janani.jayaraj.332@k12.friscoisd.org",
        ],
      },
    ],
  },
  {
    title: "Marketing Team",
    contacts: [
      {
        emails: [
          "avani.manika.466@k12.friscoisd.org",
          "gurnima.chadha.695@k12.friscoisd.org",
        ],
      },
    ],
  },
];

function EmailLink({ email }: { email: string }) {
  return (
    <a
      href={`mailto:${email}`}
      className="break-all text-[0.9375rem] text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-royal-bright"
    >
      {email}
    </a>
  );
}

function ContactRow({ group }: { group: Group }) {
  return (
    <section className="grid gap-x-12 gap-y-4 py-8 md:grid-cols-[220px_1fr]">
      <h2 className="section-title">{group.title}</h2>

      <div className="space-y-5">
        {group.contacts.map((c, i) => (
          <div key={i}>
            {c.label && (
              <p className="text-sm text-muted-foreground">{c.label}</p>
            )}
            <div className={`flex flex-col gap-1 ${c.label ? "mt-1" : ""}`}>
              {c.emails.map((email) => (
                <EmailLink key={email} email={email} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <header className="page-head">
        <h1 className="page-title">Contact</h1>
        <p className="page-lede">
          Email the team that handles your question, or message any officer
          on SportsYou.
        </p>
      </header>

      <div className="divide-y divide-border">
        {GROUPS.map((group) => (
          <ContactRow key={group.title} group={group} />
        ))}
      </div>
    </div>
  );
}
