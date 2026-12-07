import type { Metadata } from "next";
import { PageShell } from "@/components/pages/page-shell";
import { getPage, metaTitle } from "@/lib/pages";

const ROUTE = "/services/retirement-planning";

const PAGE = getPage(ROUTE);

const SERVICE_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://elitephysicianswealthplanning.com/services/retirement-planning#service",
  name: "Retirement Planning for Physicians",
  serviceType: "Retirement planning",
  url: "https://elitephysicianswealthplanning.com/services/retirement-planning",
  description:
    "Physicians often accumulate wealth across employer plans, IRAs, brokerage accounts, practice interests, real estate, pensions, and insurance arrangements. The challenge is turning those assets into a retirement income strategy that accounts for taxes, healthcare, inflation, investment risk, family goals, and legacy priorities.",
  provider: {
    "@id": "https://elitephysicianswealthplanning.com/#organization",
  },
  mainEntityOfPage: {
    "@id": "https://elitephysicianswealthplanning.com/services/retirement-planning",
  },
} as const;

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does financial advice for retirement planning include for physicians?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It should connect the accounts and decisions that shape your financial life: employer retirement plans, IRAs, brokerage accounts, practice interests, real estate, pensions, insurance, taxes, healthcare costs, family goals, and legacy priorities. A useful planning conversation should make the assumptions and decisions clear rather than promise a particular investment return or outcome.",
      },
    },
    {
      "@type": "Question",
      name: "When should a physician begin retirement planning?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "There is no single age that works for every physician. A good time to begin or update a plan is when your career, income, family, or practice situation changes, and well before you expect to stop practicing. Residents and early-career physicians may focus on building a savings and protection framework, while established physicians may need to coordinate income, taxes, investment risk, and the transition out of medicine.",
      },
    },
    {
      "@type": "Question",
      name: "How does retirement planning change for practice owners and partners?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Practice ownership can add business valuation, succession timing, buy-sell arrangements, compensation, cash flow, employee benefits, and the eventual transition from practice income to retirement income. Retirement planning for an owner or partner should connect those business decisions with personal savings, taxes, family goals, and the timing of a potential sale or transition. Coordination with qualified tax and legal professionals may be important.",
      },
    },
    {
      "@type": "Question",
      name: "What should I look for in a retirement planning advisor?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Look for an advisor who can explain how the process addresses physician compensation, multiple account types, practice or partnership interests, tax decisions, healthcare costs, and life after medicine. Ask how assumptions are documented, how often the plan is reviewed, and who coordinates with your other qualified professionals. You should receive an educational, transparent conversation rather than promises of returns or guaranteed results.",
      },
    },
    {
      "@type": "Question",
      name: "How do taxes, healthcare, and retirement income fit together?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "They are connected decisions. The timing and order of withdrawals from different accounts can affect taxable income, portfolio longevity, Medicare premiums, and the amount available for family or charitable goals. A retirement income plan should test reasonable assumptions, explain tradeoffs, and be updated as tax rules, healthcare needs, markets, and personal circumstances change.",
      },
    },
  ],
} as const;

export const metadata: Metadata = {
  title: metaTitle(PAGE),
  description: PAGE.description,
  alternates: { canonical: ROUTE },
};

export default function Page(): React.JSX.Element {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />
      <PageShell page={getPage(ROUTE)} trail={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { href: "/services/retirement-planning", label: "Retirement planning" }]} />
    </>
  );
}
