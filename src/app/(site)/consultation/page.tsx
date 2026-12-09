import type { Metadata } from "next";
import { FormBand } from "@/components/pages/form-band";
import { PageShell } from "@/components/pages/page-shell";
import { getPage, metaTitle } from "@/lib/pages";

const ROUTE = "/consultation";

const PAGE = getPage(ROUTE);

export const metadata: Metadata = {
  title: metaTitle(PAGE),
  description: PAGE.description,
  alternates: { canonical: ROUTE },
};

export default function Page(): React.JSX.Element {
  return (
    <PageShell
      page={getPage(ROUTE)}
      trail={[{ href: "/", label: "Home" }, { href: ROUTE, label: "Book a consultation" }]}
    >
      <FormBand
        id="consultation-form"
        heading="Request a private conversation."
        note={
          <>
            A discovery discussion about your career stage, priorities, and the decisions in front of you.
            {" "}
            Submitting this form does not create an advisory relationship. Already established in your
            career? Explore{" "}
            <a
              href="/physicians/established"
              className="underline underline-offset-4 transition-colors duration-200 hover:text-gold"
            >
              financial planning for established physicians
            </a>
            .
          </>
        }
        submitLabel="Request a conversation"
        intent="Private consultation request"
      />
    </PageShell>
  );
}
