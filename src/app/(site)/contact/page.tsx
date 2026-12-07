import type { Metadata } from "next";
import { FormBand } from "@/components/pages/form-band";
import { PageShell } from "@/components/pages/page-shell";
import { getPage, metaTitle, type FormField } from "@/lib/pages";

const ROUTE = "/contact";

/**
 * The source's own notices for this form. They were stranded in a band ABOVE
 * the form, because the parser could not capture the form the client puts under
 * that heading — so the page carried the heading twice and told the visitor to
 * enter details where there were no fields. Hoisted under the form they belong to.
 */
const FINE_PRINT: readonly string[] = [
  "Please do not include sensitive personal, medical, tax, legal, or account information (Social Security numbers, account numbers, or health details) in this form.",
  "By submitting this form, you agree that Fiscal Vision Financial may contact you about your inquiry and provide educational communications. You may unsubscribe from email communications at any time. Submitting this form does not create an advisory relationship. Please do not submit sensitive personal, medical, tax, legal, or account information through this form."
];

/**
 * The client's tax planning build-out (2026-12-03): "Add Tax planning as a
 * selectable topic on the contact form, but do not add a public tax return
 * upload field." The other topics are the site's own service pillars, plus the
 * "Referral partnership" option this page's own copy asks visitors to select.
 */
const TOPIC: FormField = {
  name: "topic",
  label: "Topic",
  options: [
    "Tax planning",
    "Retirement planning",
    "Wealth management",
    "Practice & business planning",
    "Legacy planning",
    "Risk protection",
    "Referral partnership",
    "Something else",
  ],
};

const PAGE = getPage(ROUTE);

const CONTACT_PAGE_LD = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://elitephysicianswealthplanning.com/contact#contact-page",
  url: "https://elitephysicianswealthplanning.com/contact",
  name: "Elite Physicians Wealth Planning",
  mainEntity: {
    "@id": "https://elitephysicianswealthplanning.com/#organization",
  },
  publisher: {
    "@id": "https://elitephysicianswealthplanning.com/#organization",
  },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_PAGE_LD) }}
      />
    <PageShell
      page={getPage(ROUTE)}
      omitHeadings={["Send a message", "Office"]}
      trail={[{ href: "/", label: "Home" }, { href: ROUTE, label: "Contact" }]}
    >
      {/* The source repeats phone, email and hours in an "Office" band; the form
// band already renders them from the manifest brand, so that band is omitted. */}
      <FormBand
        id="contact-form"
        heading="Send a message."
        note="The practice will reply to your message. Office details are listed beside this form."
        submitLabel="Send message"
        intent="Website enquiry"
        fineprint={FINE_PRINT}
        extraFields={[TOPIC]}
      />
    </PageShell>
    </>
  );
}
