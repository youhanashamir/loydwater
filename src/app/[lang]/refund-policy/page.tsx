import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LegalPage, List, Section } from '@/components/legal';
import { COMPANY } from '@/lib/company';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ lang: string }> };

// English only, like the other legal pages: there is no /ur/refund-policy (a 404), and the footer links to this one.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== 'en') return {};
  return pageMetadata('en', '/refund-policy', {
    title: 'Refund and Cancellation Policy',
    description: 'How the Lydra Water free trial, subscription, cancellation and refunds work.',
    englishOnly: true,
  });
}

/** The trial, payment, cancelling and refunds, gathered from sections 3, 6 and 9 of the Terms of Service (no new rules): change both pages together. */
export default async function RefundPolicyPage({ params }: Props) {
  const { lang } = await params;
  if (lang !== 'en') notFound();
  const mail = <a href={`mailto:${COMPANY.email}`} className="link">{COMPANY.email}</a>;
  return (
    <LegalPage title="Refund and Cancellation Policy" updated="18 December 2026">
      <p>
        This page gathers what our <Link href="/terms" className="link">Terms of Service</Link> say about the free trial, your subscription, cancelling and refunds for {COMPANY.legalName} (&ldquo;Lydra&rdquo;).
      </p>

      <Section title="1. Free trial">
        <p>A new account starts with a free trial of the length we give you. After the trial the service continues while your subscription is paid.</p>
      </Section>

      <Section title="2. Subscription and payment">
        <List>
          <li>The fee and the billing period are the ones agreed with you when you sign up (see the <Link href="/pricing" className="link">Pricing</Link> page).</li>
          <li>Payments are made to Lydra directly and recorded by us.</li>
        </List>
      </Section>

      <Section title="3. If your trial ends or a payment is overdue">
        <List>
          <li>If your trial ends, or your subscription is overdue or cancelled, your Lydra account is closed: you can still sign in, see why it is closed and sign out.</li>
          <li>Your customers&rsquo; WhatsApp messages still reach Lydra and are kept as described in the <Link href="/privacy-policy" className="link">Privacy Policy</Link>, but while the account is closed no orders are created from them and no bills are sent.</li>
          <li>When you pay, access returns. Messages that arrived while the account was closed are not turned into orders automatically; ask us if you need one read again.</li>
        </List>
      </Section>

      <Section title="4. Cancelling">
        <p>
          You can stop using Lydra at any time and ask us to delete your account and data; the steps are on the <Link href="/data-deletion" className="link">Data Deletion</Link> page.
        </p>
      </Section>

      <Section title="5. Refunds">
        <p>TEMP Fees already paid are not refunded unless we agree otherwise in writing.</p>
      </Section>

      <Section title="6. Charges from Meta">
        <p>
          Any charges from Meta for your WhatsApp Business account are between you and Meta. You manage your own Meta payment method and billing. We do not collect them.
        </p>
      </Section>

      <Section title="7. Contact">
        <p>
          Questions about your subscription or a refund: {mail}. {COMPANY.legalName}, {COMPANY.address}, {COMPANY.phone}.
        </p>
      </Section>
    </LegalPage>
  );
}
