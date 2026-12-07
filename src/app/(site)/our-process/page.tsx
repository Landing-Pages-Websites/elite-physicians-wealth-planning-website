import type { Metadata } from "next";
import { PageShell } from "@/components/pages/page-shell";
import { getPage, metaTitle } from "@/lib/pages";

const ROUTE = "/our-process";

const PAGE = getPage(ROUTE);

const webPageLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://elitephysicianswealthplanning.com/our-process#webpage",
  url: "https://elitephysicianswealthplanning.com/our-process",
  name: PAGE.title,
  description: PAGE.description,
  publisher: {
    "@id": "https://elitephysicianswealthplanning.com/#organization",
  },
  about: {
    "@id": "https://elitephysicianswealthplanning.com/#physician-focused-planning",
  },
  mainEntity: {
    "@id": "https://elitephysicianswealthplanning.com/#physician-focused-planning",
  },
};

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }}
      />
      <PageShell
        page={getPage(ROUTE)}
        trail={[{ href: "/", label: "Home" }, { href: "/our-process", label: "Our process" }]}
      />
    </>
  );
}
