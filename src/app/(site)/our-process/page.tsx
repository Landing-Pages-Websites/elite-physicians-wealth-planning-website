import type { Metadata } from "next";
import { PageShell } from "@/components/pages/page-shell";
import { getPage, metaTitle } from "@/lib/pages";

const ROUTE = "/our-process";

const PAGE = getPage(ROUTE);

const WEBPAGE_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://elitephysicianswealthplanning.com/our-process#webpage",
      url: "https://elitephysicianswealthplanning.com/our-process",
      name: "The Elite Physician Wealth Blueprint™",
      description:
        "A structured process designed to help busy medical professionals identify planning gaps, prioritize action steps, coordinate advisors, and update the plan as career, family, income, and tax laws change.",
      publisher: {
        "@id": "https://elitephysicianswealthplanning.com/#organization",
      },
      about: {
        "@id": "https://elitephysicianswealthplanning.com/#physician-focused-planning",
      },
      mainEntity: {
        "@id": "https://elitephysicianswealthplanning.com/#physician-focused-planning",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBPAGE_LD) }}
      />
      <PageShell page={getPage(ROUTE)} trail={[{ href: "/", label: "Home" }, { href: "/our-process", label: "Our process" }]} />
    </>
  );
}
