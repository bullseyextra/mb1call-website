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

export const metadata: Metadata = pageMeta(pageSeo.crmPrivacy);

export default function CrmPrivacyPage() {
  return (
    <Section>
      <Container className="max-w-3xl">
        <Eyebrow>MB1Call CRM</Eyebrow>
        <Heading as="h1" className="mt-3">
          Privacy policy
        </Heading>
        <p className="mt-4 text-sm text-muted">Last updated: December 30, 2026</p>
        <div className="mt-8 space-y-8 text-[1.05rem] leading-relaxed text-ink-3">
          <p>
            This privacy policy explains how MB1Call CRM handles information.
            MB1Call CRM is a private staff app used only by authorized{" "}
            {site.legalName} staff. It is separate from the{" "}
            <Link href="/privacy" className="text-brand hover:underline">
              website privacy policy
            </Link>{" "}
            for mb1call.ca.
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
            <h2 className="font-display text-2xl text-ink">
              What QuickBooks data the app accesses
            </h2>
            <p className="mt-2">
              When authorized staff connect {site.name}&apos;s own
              QuickBooks Online company, MB1Call CRM can access:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>Customers</li>
              <li>Contact details</li>
              <li>Items</li>
              <li>Estimates</li>
              <li>Invoices</li>
            </ul>
            <p className="mt-3">
              The app can also create pending estimates in that same
              QuickBooks company. It does not access anyone else&apos;s
              QuickBooks data.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Why we use it</h2>
            <p className="mt-2">
              We use this information for internal order tracking. Staff use
              it to see customers, products, estimates, and invoices while
              they handle MB1Call orders. The app is not used for advertising,
              and it is not offered to the public.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">
              Where the data is stored
            </h2>
            <p className="mt-2">
              QuickBooks data used by the app is stored in a secure hosted
              database. Access is behind staff sign-in. Only authorized
              MB1Call staff can open the app.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">
              Never sold or shared
            </h2>
            <p className="mt-2">
              We never sell this information. We never share it with other
              companies for their own use. We may disclose information only
              when the law requires it.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">
              QuickBooks sign-in tokens
            </h2>
            <p className="mt-2">
              The connection to QuickBooks uses OAuth, which is the standard
              QuickBooks sign-in and permission flow. OAuth tokens are stored
              encrypted.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">
              Disconnecting QuickBooks
            </h2>
            <p className="mt-2">
              Staff can disconnect QuickBooks from MB1Call CRM at any time.
              After a disconnect, the app stops reading new QuickBooks data.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">
              Deleting data
            </h2>
            <p className="mt-2">
              You can ask us to delete data the app holds. Email {site.email}{" "}
              to make a request. We will delete the data unless the law
              requires us to keep it.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">
              Canadian privacy law
            </h2>
            <p className="mt-2">
              Canada&apos;s Personal Information Protection and Electronic
              Documents Act (PIPEDA) is the federal privacy law for how
              businesses handle personal information in commercial activity.
              In plain terms: we collect only what we need for a stated
              purpose, we protect it, we do not use it for unrelated
              purposes, and people can ask what we hold about them and ask us
              to correct or delete it.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Your rights</h2>
            <p className="mt-2">
              You may ask to see, correct, or delete personal information
              MB1Call CRM holds. Email {site.email} to make a request.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Contact</h2>
            <p className="mt-2">
              Privacy questions about MB1Call CRM: email {site.email} or call{" "}
              {site.phoneDisplay}. Mail: {site.address.line}.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Related terms</h2>
            <p className="mt-2">
              Use of the app is also covered by the{" "}
              <Link href="/crm-terms" className="text-brand hover:underline">
                MB1Call CRM terms of use
              </Link>
              .
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Changes</h2>
            <p className="mt-2">
              We may update this policy. Changes will be posted on this page
              with a new last-updated date.
            </p>
          </section>
        </div>
      </Container>
    </Section>
  );
}
