import React from 'react';
import { Metadata } from 'next';
import LegalPage from '../../src/components/LegalPage';
import { BOOKING_URL } from '../../src/callHours';
import { EMAIL, LEGAL_ENTITY, OFFICES } from '../../src/siteContent';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy and data handling practices for Web Total Solution.',
  alternates: {
    canonical: 'https://www.webtotalsolution.com/privacy',
  },
};

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      summary="What information this website collects, why, and who it is shared with."
      lastUpdated="19 December 2026"
    >
      <h2>1. Introduction</h2>
      <p>
        Web Total Solution respects your privacy. This policy explains what information we collect when you visit this
        website or send us an enquiry, and how we use it.
      </p>

      <p>
        {LEGAL_ENTITY ?? 'Web Total Solution'}, {OFFICES[0].lines.join(', ')}, India, is the controller of this
        information. Contact us about it at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>

      <h2>2. Information we collect</h2>
      <ul>
        <li>
          <strong>Information you send us:</strong> your name and email address, phone or WhatsApp number where requested,
          and any optional business name, business type, current website, requested website type, budget, timeline and project details. You provide
          this when you use an enquiry form or contact us by email, phone or WhatsApp.
        </li>
        <li>
          <strong>Technical information:</strong> information our hosting and backend providers record automatically
          when the site is accessed, such as IP address, browser type, the pages requested and the time of the
          request.
        </li>
      </ul>

      <h2>3. How we use it</h2>
      <ul>
        <li>To reply to your enquiry and prepare a scope and quote.</li>
        <li>To carry out a project if you become a client.</li>
        <li>To keep the website running and secure, and to understand how it is used.</li>
      </ul>
      <p>We do not sell your information.</p>

<<<<<<< HEAD
      <h2>Visitors from the UK and European Economic Area</h2>
      <p>Under the UK GDPR and the EU GDPR, we rely on these legal bases:</p>
      <ul>
        <li>Steps you ask us to take before a contract, and the contract itself, for enquiries and client projects.</li>
        <li>Our legitimate interest in running and securing this website, for technical information.</li>
        <li>Your consent, for measurement cookies. You can withdraw it at any time.</li>
      </ul>
      <p>
        We are based in India, and our service providers may process information outside the UK and European Economic
        Area. We keep enquiry details only as long as needed to answer them, to carry out any project that follows and
        to meet legal record-keeping duties.
      </p>

      <h2>Campaign measurement and your choices</h2>
=======
      <h2>Website measurement and your choices</h2>
>>>>>>> 975926e32cf2b95e321fb0a597130c2d840e15d0
      <p>
        This site uses Google Tag Manager to load measurement tags after you choose to allow measurement. Our website
        design campaign pages can also use Google Analytics and Google Ads to measure visits, successful enquiries and
        clicks on phone or WhatsApp links. You can change your choice using Measurement preferences. The enquiry form works
        without measurement. Contact details and project descriptions are not sent to Google as measurement events.
      </p>
      <p>
        If you allow measurement, campaign parameters and advertising click identifiers from your visit may be saved in
        session storage for up to 30 minutes and included with your enquiry to help us understand its source. Google may
        use cookies for measurement. Your measurement preference is saved in local storage. A temporary enquiry confirmation
        is kept in session storage so the next-steps page can confirm a submission. Phone and WhatsApp clicks show interest;
        they do not establish that an enquiry or qualified lead was received.
      </p>

      <h2>4. Who we share it with</h2>
      <ul>
        <li>
          <strong>Service providers:</strong> companies that host this website and store enquiries on our behalf, and
          the email and messaging services we use to reply to you.
        </li>
        <li>
          <strong>Embedded maps:</strong> the contact page can show a Google map of our offices. The map loads only
          when you choose to open it, and Google then receives the request under its own privacy policy.
        </li>
        {BOOKING_URL && (
          <li>
            <strong>Booking calendar:</strong> the contact page embeds a calendar from{' '}
            {new URL(BOOKING_URL).hostname.endsWith('calendly.com') ? 'Calendly' : 'Cal.com'}. It receives your request
            when the calendar loads, and the details you enter to book a time, under its own privacy policy.
          </li>
        )}
        <li>
          <strong>Legal requirements:</strong> where disclosure is required by law or needed to protect our rights or
          the safety of others.
        </li>
      </ul>

      <h2>5. Security</h2>
      <p>
        We take reasonable administrative and technical measures to protect your information. No method of
        transmission or storage is completely secure, so we cannot guarantee absolute security.
      </p>

      <h2>6. Your choices</h2>
      <p>
        You can ask us for a copy of the information we hold about you, or ask us to correct, delete or restrict it,
        object to how we use it or ask for it in a portable form, by writing to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        You can also complain to your data protection authority.
      </p>
    </LegalPage>
  );
}
