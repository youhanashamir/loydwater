import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LegalPage, List, Section, Steps } from '@/components/legal';
import { COMPANY } from '@/lib/company';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ lang: string }> };

// English only, like the other legal pages: there is no /ur/data-deletion (a 404), and the footer links to this one.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== 'en') return {};
  return pageMetadata('en', '/data-deletion', {
    title: 'Data Deletion Instructions',
    description: 'How a vendor or a vendor’s customer can ask Lydra Water to delete their data, what is deleted, and how long it takes.',
    englishOnly: true,
  });
}

export default async function DataDeletionPage({ params }: Props) {
  const { lang } = await params;
  if (lang !== 'en') notFound();
  const mail = <a href={`mailto:${COMPANY.email}`} className="link">{COMPANY.email}</a>;
  return (
    <LegalPage title="Data Deletion Instructions" updated="14 December 2026">
      <p>
        You can ask Lydra Water to delete your data at any time. This page explains how, what is deleted and how long it takes. It applies to Vendors (the delivery businesses that use
        Lydra) and to a Vendor&rsquo;s customers whose details and messages are kept in Lydra.
      </p>

      <Section title="If you are a Vendor">
        <Steps>
          <li>
            <strong>Disconnect your WhatsApp number (optional).</strong> In Lydra, open Settings, then WhatsApp, and choose Disconnect. Lydra then stops receiving your number&rsquo;s messages, is
            unsubscribed from your WhatsApp Business account, and deletes the access token it stored for your number. You can also remove Lydra from your WhatsApp Business account in your
            Meta Business settings; Lydra notices this and disconnects. Disconnecting does not delete the rest of your data. Step 2 does.
          </li>
          <li>
            <strong>Send us a request.</strong> Email {mail} with the subject &ldquo;Data deletion request&rdquo; and the phone number or account email of your Lydra account.
          </li>
          <li>
            <strong>We confirm it is you.</strong> We may ask you for a detail only the account owner would know. We do this to protect you: we will not delete an account for someone else.
          </li>
          <li>
            <strong>We delete your data and tell you.</strong> We delete your account and all related data within 30 days of your request, and confirm by email when it is done.
          </li>
        </Steps>
      </Section>

      <Section title="If you are a customer of a Vendor">
        <p>Your details and messages are kept by the Vendor you ordered from. You can:</p>
        <List>
          <li>ask that Vendor to delete your customer record, which they can do themselves in Lydra; or</li>
          <li>email {mail} with the subject &ldquo;Data deletion request&rdquo;, your phone number and the name of the Vendor. We confirm and delete your messages and records within 30 days.</li>
        </List>
      </Section>

      <Section title="What is deleted">
        <List>
          <li>The Vendor account and its settings.</li>
          <li>Customer records, orders, deliveries, payments, bottle and cylinder balances and deposits.</li>
          <li>WhatsApp messages, voice-note transcripts and voice-note audio.</li>
          <li>Records of the monthly bill messages that were sent.</li>
          <li>The WhatsApp connection details for the number, including its stored PIN. (The access token is already deleted when a number is disconnected.)</li>
        </List>
      </Section>

      <Section title="What is deleted automatically anyway">
        <List>
          <li>WhatsApp messages and voice-note audio: 28 days after they arrive.</li>
          <li>The small record that a monthly bill message was sent: 13 months after it was sent.</li>
        </List>
        <p>
          More detail is in the <Link href="/privacy-policy" className="link">Privacy Policy</Link>.
        </p>
      </Section>

      <Section title="What we may keep">
        <p>TEMP Records that the law requires us to keep, such as the payment records of a Vendor&rsquo;s subscription, are kept for as long as the law requires and then deleted.</p>
      </Section>

      <Section title="What we cannot delete">
        <p>
          Lydra cannot delete messages that are in WhatsApp itself: on Meta&rsquo;s servers, or in the chats on the phones of the Vendor and the customer. Those are covered by WhatsApp&rsquo;s and
          Meta&rsquo;s own policies and settings.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about deleting your data: {mail}. {COMPANY.legalName}, {COMPANY.address}, {COMPANY.phone}.
        </p>
      </Section>
    </LegalPage>
  );
}
