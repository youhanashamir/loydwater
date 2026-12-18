import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LegalPage, List, Section } from '@/components/legal';
import { COMPANY } from '@/lib/company';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ lang: string }> };

// English only, like the privacy policy: there is no /ur/terms (a 404), and the footer links to this one.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== 'en') return {};
  return pageMetadata('en', '/terms', {
    title: 'Terms of Service',
    description: 'The terms for using Lydra Water: accounts, your WhatsApp Business number and Meta, subscriptions, acceptable use and liability.',
    englishOnly: true,
  });
}

export default async function TermsPage({ params }: Props) {
  const { lang } = await params;
  if (lang !== 'en') notFound();
  const mail = <a href={`mailto:${COMPANY.email}`} className="link">{COMPANY.email}</a>;
  return (
    <LegalPage title="Terms of Service" updated="14 December 2026">
      <p>
        These terms are an agreement between {COMPANY.legalName}, {COMPANY.address} (&ldquo;Lydra&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), and the water-can or gas-cylinder (LPG) delivery
        business that uses Lydra Water (&ldquo;you&rdquo;, the &ldquo;Vendor&rdquo;). By creating an account or using Lydra you accept them. If you do not accept them, do not use Lydra.
      </p>

      <Section title="1. The service">
        <p>
          Lydra Water is software for recording orders, deliveries, bottle and cylinder deposits, customers and payments. It reads the WhatsApp messages your customers send to your
          business number and turns order messages into order records for you to check and manage. How we handle information is described in our{' '}
          <Link href="/privacy-policy" className="link">Privacy Policy</Link>, which is part of these terms.
        </p>
      </Section>

      <Section title="2. Your account">
        <List>
          <li>You must give correct business and contact details and keep them up to date.</li>
          <li>Your account is verified by a WhatsApp message from the phone number you signed up with.</li>
          <li>You are responsible for your password and for everything done through your account. Tell us at once if you think someone else has access.</li>
        </List>
      </Section>

      <Section title="3. Your WhatsApp Business number and Meta">
        <List>
          <li>The WhatsApp Business number and WhatsApp Business account you connect to Lydra belong to you, not to us. You connect them through Meta&rsquo;s own sign-up window and can disconnect them at any time.</li>
          <li>You are responsible for following Meta&rsquo;s WhatsApp Business Terms and WhatsApp Business Messaging Policy for your number, and for what is sent from it.</li>
          <li>Any charges from Meta for your WhatsApp Business account are between you and Meta. You manage your own Meta payment method and billing. We do not collect them.</li>
          <li>Lydra is not part of, endorsed by or affiliated with Meta or WhatsApp. Meta can limit, suspend or close a WhatsApp number or account. We are not responsible for that or for what follows from it.</li>
        </List>
      </Section>

      <Section title="4. Your customers and your data">
        <List>
          <li>The customer records, orders and payments you enter or create in Lydra are yours. We process them for you to provide the service.</li>
          <li>You are responsible for having the right to hold your customers&rsquo; details and to receive their messages in Lydra, and for the accuracy of what you record.</li>
          <li>The monthly bill message is sent to a customer only when you turn it on. You are responsible for the amounts it lists.</li>
        </List>
      </Section>

      <Section title="5. Reading orders automatically">
        <p>
          Lydra uses rules and, where enabled, AI and speech-to-text to read orders from text and voice messages. This can be wrong. Messages that are unclear are kept for you to check,
          but you should check the orders Lydra creates before you rely on them. We do not promise that every message will be read correctly.
        </p>
      </Section>

      <Section title="6. Subscription and payment">
        <List>
          <li>A new account starts with a free trial of the length we give you. After the trial the service continues while your subscription is paid.</li>
          <li>The fee and the billing period are the ones agreed with you when you sign up (see the <Link href="/pricing" className="link">Pricing</Link> page). Payments are made to Lydra directly and recorded by us.</li>
          <li>
            If your trial ends, or your subscription is overdue or cancelled, your Lydra account is closed: you can still sign in, see why it is closed and sign out. Your customers&rsquo; WhatsApp
            messages still reach Lydra and are kept as described in the Privacy Policy, but while the account is closed no orders are created from them and no bills are sent. When you pay, access
            returns. Messages that arrived while the account was closed are not turned into orders automatically; ask us if you need one read again.
          </li>
          <li>TEMP Fees already paid are not refunded unless we agree otherwise in writing.</li>
        </List>
      </Section>

      <Section title="7. Acceptable use">
        <p>You will not:</p>
        <List>
          <li>use Lydra for anything unlawful, or to send spam, threats or anything that breaks Meta&rsquo;s WhatsApp policies;</li>
          <li>try to see another Vendor&rsquo;s data, or to break, overload or get around the security of Lydra;</li>
          <li>copy, resell or reverse-engineer Lydra, or give your login to anyone outside your business.</li>
        </List>
      </Section>

      <Section title="8. Availability and changes">
        <p>
          We work to keep Lydra running but do not promise that it will always be available or free of errors. We may change, add or remove features, and may stop the service with reasonable notice.
        </p>
      </Section>

      <Section title="9. Suspension and ending">
        <List>
          <li>You can stop using Lydra at any time and ask us to delete your account and data; the steps are on the <Link href="/data-deletion" className="link">Data Deletion</Link> page.</li>
          <li>We may suspend or close an account that breaks these terms, is unpaid, or puts other Vendors, their customers or our relationship with Meta at risk.</li>
        </List>
      </Section>

      <Section title="10. Our responsibility">
        <p>
          Lydra is provided &ldquo;as is&rdquo;. As far as the law allows, we are not liable for indirect or consequential loss, such as lost sales, a missed or misread customer message, or a
          suspended WhatsApp number. Nothing in these terms limits a liability that cannot be limited by law.
        </p>
      </Section>

      <Section title="11. Governing law">
        <p>TEMP These terms are governed by the laws of Pakistan, and the courts of Lahore have jurisdiction.</p>
      </Section>

      <Section title="12. Changes to these terms">
        <p>We may update these terms. The &ldquo;Last updated&rdquo; date above shows when they last changed. If you keep using Lydra after a change, you accept the new terms.</p>
      </Section>

      <Section title="13. Contact">
        <p>
          Questions about these terms: {mail}. {COMPANY.legalName}, {COMPANY.address}, {COMPANY.phone}.
        </p>
      </Section>
    </LegalPage>
  );
}
