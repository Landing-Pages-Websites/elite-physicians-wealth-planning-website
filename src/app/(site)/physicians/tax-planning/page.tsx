import type { Metadata } from "next";
import { PageCta } from "@/components/pages/page-cta";
import { PageShell } from "@/components/pages/page-shell";
import { ctaSection, getPage, metaTitle } from "@/lib/pages";

const ROUTE = "/physicians/tax-planning";

const PAGE = getPage(ROUTE);
const CTA = ctaSection(PAGE);

export const metadata: Metadata = {
  title: metaTitle(PAGE),
  description: PAGE.description,
  alternates: { canonical: ROUTE },
};

/** The client's tax planning build-out (Drive, 2026-12-03): the section's landing page. */
export default function Page(): React.JSX.Element {
  return (
    <PageShell
      page={PAGE}
      trail={[{ href: "/", label: "Home" }, { href: "/physicians", label: "Physicians" }, { href: ROUTE, label: "Physician tax planning" }]}
      heroAction={{ href: "/schedule", label: "Request a Tax Planning Conversation" }}
      heroSecondary={{ href: "/physicians/tax-planning-process", label: "See How the Process Works" }}
      closing={CTA ? <PageCta section={CTA} actionLabel="Request a Tax Planning Conversation" /> : null}
    />
  );
}
