import type { Metadata } from "next";
import { PageCta } from "@/components/pages/page-cta";
import { PageShell } from "@/components/pages/page-shell";
import { ctaSection, getPage, metaTitle } from "@/lib/pages";

const ROUTE = "/physicians/tax-planning-process";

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
        { href: ROUTE, label: "Process" },
      ]}
      heroAction={{ href: "/schedule", label: "Request an Introductory Conversation" }}
      closing={CTA ? <PageCta section={CTA} actionLabel="Talk With Us About Tax Planning" /> : null}
    />
  );
}
