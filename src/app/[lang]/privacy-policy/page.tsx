import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LegalPage, List, Section } from '@/components/legal';
import { COMPANY } from '@/lib/company';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ lang: string }> };

// English only: there is no /ur/privacy-policy (it is a 404, and the footer links to this one).
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== 'en') return {};
  return pageMetadata('en', '/privacy-policy', {
    title: 'Privacy Policy',
    description: 'How Lydra Water collects, uses, stores and deletes information for vendors, their customers and WhatsApp messages.',
    englishOnly: true,
  });
}

export default async function PrivacyPolicyPage({ params }: Props) {
  const { lang } = await params;
  if (lang !== 'en') notFound();
  const mail = <a href={`mailto:${COMPANY.email}`} className="link">{COMPANY.email}</a>;
  return (
    <LegalPage title="Privacy Policy" updated="14 December 2026">
      <p>
        Lydra Water (&ldquo;Lydra&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is software used by water-can and gas-cylinder (LPG) delivery businesses (&ldquo;Vendors&rdquo;) in
        Pakistan to record orders, deliveries, bottle and cylinder deposits and payments. Vendors connect their own WhatsApp Business number to Lydra so that the
        WhatsApp messages their customers send them can be recorded as orders. Lydra is operated by {COMPANY.legalName}, {COMPANY.address}. This policy explains what we
        collect, why, and your choices.
      </p>

      <Section title="1. Information we collect">
        <List>
          <li><strong>Vendor account information:</strong> business name, owner name, phone number, email address, area or city, and account settings.</li>
          <li><strong>Customer records created by Vendors:</strong> customer name, phone number, address, delivery area, orders, bottle and cylinder balances, deposits and payments.</li>
          <li>
            <strong>WhatsApp messages sent to a Vendor&rsquo;s business number:</strong> the sender&rsquo;s phone number and WhatsApp profile name, the time sent, text messages, and
            voice notes (audio and, where enabled, an automatic transcript). Other message types (images, stickers, locations, documents) are recorded only as a placeholder; their
            content is not downloaded.
          </li>
          <li>
            <strong>A Vendor&rsquo;s WhatsApp connection details:</strong> the WhatsApp Business account, phone number and business identifiers that Meta gives us when the Vendor
            connects, and the access token and two-step PIN for that number. The token and the PIN are stored encrypted.
          </li>
          <li>
            <strong>Monthly bill messages we send:</strong> when a Vendor has turned the automatic bill on, a record of each bill message sent to one of their customers: the customer,
            the month, the amount owed, the time and whether it was delivered, plus the text of the message.
          </li>
          <li>
            <strong>Messages you send us through the website contact form:</strong> your name, email address and message. We use them only to reply to you. They are sent to our support
            mailbox; the website does not keep a copy.
          </li>
          <li><strong>Technical data:</strong> standard server logs (request time, IP address, error codes) used for security and troubleshooting. Logs do not contain message text.</li>
        </List>
      </Section>

      <Section title="2. How we use information">
        <List>
          <li>To show Vendors the messages their customers sent and to turn order messages into order records.</li>
          <li>To track deliveries, bottle and cylinder balances, deposits and payments for the Vendor.</li>
          <li>To operate, secure and improve the service.</li>
        </List>
        <p>We do not use message content for advertising, and we do not sell personal information.</p>
      </Section>

      <Section title="3. How we use the WhatsApp Business Platform">
        <p>
          Lydra uses Meta&rsquo;s WhatsApp Business Platform. Messages that customers send to a Vendor&rsquo;s connected number are delivered to us by Meta, stored for the Vendor, and read
          to create orders. A Vendor can disconnect their number at any time.
        </p>
        <p>
          The only message we send to a Vendor&rsquo;s customers is a monthly bill message: at most one a month, to a customer who has messaged that Vendor, only when that Vendor has turned
          the feature on, and it lists what the customer owes that Vendor. We send no other messages, no advertising and no reminders.
        </p>
      </Section>

      <Section title="4. Sharing">
        <p>We share information only with service providers that help us run Lydra, under confidentiality obligations:</p>
        <List>
          <li><strong>Meta Platforms (WhatsApp Business Platform):</strong> delivers the messages sent to a Vendor&rsquo;s number and the monthly bill message sent from it.</li>
          <li><strong>Cloudflare (R2 storage):</strong> stores voice-note audio in a private bucket.</li>
          <li><strong>AI and speech-to-text providers (where enabled by us):</strong> to read an order from a message or transcribe a voice note. They receive only the message needed for that purpose.</li>
        </List>
        <p>Each Vendor can see only their own customers and messages. We may disclose information if required by law.</p>
      </Section>

      <Section title="5. How long we keep information">
        <List>
          <li>WhatsApp messages are kept for 28 days, then deleted automatically.</li>
          <li>The text of a bill message we sent is kept for 28 days like any other message. The small record that it was sent (customer, month, amount, result) is kept for 13 months, then deleted automatically.</li>
          <li>If a message created an order, its text or transcript is kept as long as that order exists; its audio is still deleted after 28 days.</li>
          <li>Vendor and customer records are kept while the Vendor&rsquo;s account is active, or until deletion is requested.</li>
        </List>
      </Section>

      <Section title="6. Security">
        <p>
          Data is transmitted over HTTPS. Voice notes are stored privately and can only be played through short-lived links by the Vendor they belong to. A Vendor&rsquo;s WhatsApp access
          token and PIN are stored encrypted. Access to each Vendor&rsquo;s data is restricted to that Vendor&rsquo;s account.
        </p>
      </Section>

      <Section title="7. Your choices and data deletion">
        <List>
          <li>Customers who messaged a Vendor can ask that Vendor, or us directly, to delete their messages and records.</li>
          <li>Vendors can request deletion of their account and all related data.</li>
        </List>
        <p>
          To request deletion, email {mail} with the subject &ldquo;Data deletion request&rdquo; and the phone number (or account email) concerned. We will confirm and complete the deletion
          within 30 days. Messages are in any case deleted automatically after 28 days. The steps are on the{' '}
          <Link href="/data-deletion" className="link">Data Deletion</Link> page.
        </p>
      </Section>

      <Section title="8. Children">
        <p>Lydra is a business tool and is not directed at children under 13.</p>
      </Section>

      <Section title="9. Changes">
        <p>We may update this policy. The &ldquo;Last updated&rdquo; date above shows when it last changed.</p>
      </Section>

      <Section title="10. Contact">
        <p>
          Questions about this policy: {mail}. {COMPANY.legalName}, {COMPANY.address}, {COMPANY.phone}.
        </p>
      </Section>
    </LegalPage>
  );
}
