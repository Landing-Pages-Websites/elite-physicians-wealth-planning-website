import type { Metadata } from "next";
import { PageCta } from "@/components/pages/page-cta";
import { PageShell } from "@/components/pages/page-shell";
import { ctaSection, getPage, metaTitle } from "@/lib/pages";

const ROUTE = "/physicians/tax-planning-practice-owners";

const PAGE = getPage(ROUTE);
const CTA = ctaSection(PAGE);

export const metadata: Metadata = {
  title: metaTitle(PAGE),
  description: PAGE.description,
  alternates: { canonical: ROUTE },
};

export default function Page(): React.JSX.Element {
  return (
    <PageShell
      page={PAGE}
      trail={[
        { href: "/", label: "Home" },
        { href: "/physicians", label: "Physicians" },
        { href: "/physicians/tax-planning", label: "Physician tax planning" },
        { href: ROUTE, label: "Practice owners" },
      ]}
      heroAction={{ href: "/schedule", label: "Discuss Your Practice Planning Priorities" }}
      closing={CTA ? <PageCta section={CTA} actionLabel="Request a Practice Tax Planning Conversation" /> : null}
    />
  );
}
