import type { Metadata } from "next";
import Link from "next/link";
import {
  Container,
  Eyebrow,
  Heading,
  Section,
} from "@/components/LayoutBits";
import { pageMeta, pageSeo } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta(pageSeo.crmTerms);

export default function CrmTermsPage() {
  return (
    <Section>
      <Container className="max-w-3xl">
        <Eyebrow>MB1Call CRM</Eyebrow>
        <Heading as="h1" className="mt-3">
          Terms of use
        </Heading>
        <p className="mt-4 text-sm text-muted">Last updated: December 30, 2026</p>
        <div className="mt-8 space-y-8 text-[1.05rem] leading-relaxed text-ink-3">
          <p>
            These terms are the End-User License Agreement for MB1Call CRM, a
            private staff app operated by {site.legalName} Please read them
            before you use the app.
          </p>
          <section>
            <h2 className="font-display text-2xl text-ink">Who we are</h2>
            <p className="mt-2">
              {site.legalName}
              <br />
              {site.address.line}
              <br />
              Email: {site.email}
              <br />
              Phone: {site.phoneDisplay}
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">What the app is</h2>
            <p className="mt-2">
              MB1Call CRM is an internal tool. It is used only by authorized{" "}
              {site.legalName} staff. The app runs at
              mb1call-crm.apps.grok.bot. It is not a public service, and it is
              not offered to customers or the public.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Who may use it</h2>
            <p className="mt-2">
              Only people {site.legalName} has authorized may sign in. If you
              are not authorized staff, you may not use MB1Call CRM. There is
              no public access.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">
              QuickBooks Online
            </h2>
            <p className="mt-2">
              MB1Call CRM connects to {site.name}&apos;s own QuickBooks
              Online company. The app can read customers, products, stock,
              estimates, and invoices. It can also create pending estimates.
              It does not connect to anyone else&apos;s QuickBooks company.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">No fees</h2>
            <p className="mt-2">
              There are no fees to use MB1Call CRM. The app is an internal
              staff tool, not a paid product.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Acceptable use</h2>
            <p className="mt-2">
              Authorized staff may use the app only for {site.name}&apos;s
              internal work. You may not share sign-in details, try to see
              data you are not allowed to see, or use the app for any other
              purpose.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Provided as-is</h2>
            <p className="mt-2">
              MB1Call CRM is provided as-is. {site.legalName} does not promise
              that the app will always be available, free of errors, or fit a
              particular purpose. To the extent the law allows,{" "}
              {site.legalName} is not liable for loss that comes from using
              the app.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">
              Disconnecting QuickBooks
            </h2>
            <p className="mt-2">
              Authorized staff can disconnect QuickBooks from MB1Call CRM at
              any time. {site.legalName} may also suspend or end access if
              these terms are broken, or if the app is no longer needed.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Privacy</h2>
            <p className="mt-2">
              How the app handles information is described in the{" "}
              <Link href="/crm-privacy" className="text-brand hover:underline">
                MB1Call CRM privacy policy
              </Link>
              .
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Governing law</h2>
            <p className="mt-2">
              These terms are governed by the laws of Manitoba and the federal
              laws of Canada that apply there. Courts in Manitoba have
              jurisdiction over disputes about these terms or the app.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Contact</h2>
            <p className="mt-2">
              Questions about these terms: email {site.email} or call{" "}
              {site.phoneDisplay}. Mail: {site.address.line}.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Changes</h2>
            <p className="mt-2">
              We may update these terms. The new version will be posted on
              this page with a new last-updated date. Continued use of
              MB1Call CRM after a change means you accept the updated terms.
            </p>
          </section>
        </div>
      </Container>
    </Section>
  );
}
