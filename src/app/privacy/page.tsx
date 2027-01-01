import type { Metadata } from 'next'
import { DocShell } from '@/components/DocShell'

const SITE = 'https://imgprompt.craftisle.com'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Prompt Hub handles data, cookies and advertising.',
  alternates: { canonical: `${SITE}/privacy/` },
}

export default function PrivacyPage() {
  return (
    <DocShell title="Privacy Policy">
      <h2>1. Overview</h2>
      <p>
        Prompt Hub (imgprompt.craftisle.com) is a free, no-signup library of AI image prompts.
        This policy explains what data is processed when you visit, why, and the choices you have.
        We do not run user accounts and we do not sell personal information.
      </p>

      <h2>2. Information we process</h2>
      <ul>
        <li><strong>No account data.</strong> You can browse and copy prompts without registering.</li>
        <li><strong>Local preferences.</strong> Favourites, recent searches and display settings are kept in your browser storage and stay on your device.</li>
        <li><strong>Aggregate usage data.</strong> We count page views to understand which categories are useful. These statistics are aggregated and are not used to identify individual visitors.</li>
        <li><strong>Technical logs.</strong> Our hosting and CDN provider records standard request data (IP address, user agent, requested URL, timestamp) to deliver content and prevent abuse.</li>
        <li><strong>Contact messages.</strong> If you email us, we receive your address and message so we can reply.</li>
      </ul>

      <h2>3. Cookies and similar technologies</h2>
      <p>
        Essential cookies keep the site working. Analytics and advertising cookies are used only
        as described below. You can block or delete cookies at any time in your browser settings.
      </p>

      <h2>4. Advertising</h2>
      <p>
        We use third-party advertising to keep Prompt Hub free. The advertising partner currently
        serving ads on this site is <strong>Google AdSense</strong>.
      </p>
      <ul>
        <li>Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website and other websites.</li>
        <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the internet.</li>
        <li>Google&apos;s privacy policy: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">https://policies.google.com/privacy</a></li>
        <li>You can opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a> or <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info</a>.</li>
      </ul>
      <p>
        For visitors in the EEA, the UK and Switzerland, a Google-certified consent message asks for
        consent before Google AdSense sets advertising cookies. You can withdraw or change your
        choice at any time by clearing site data in your browser.
      </p>

      <h2>5. How we use information</h2>
      <ul>
        <li>To operate and secure the site and diagnose errors.</li>
        <li>To understand which pages are useful so we can improve them.</li>
        <li>To display advertising that funds hosting.</li>
        <li>To answer messages you send us.</li>
      </ul>

      <h2>6. Your rights</h2>
      <p>
        Depending on where you live (for example under the GDPR or CCPA), you may have the right to
        access, correct or delete personal data we hold about you, to object to processing, or to
        withdraw consent. Email <a href="mailto:privacy@craftisle.com">privacy@craftisle.com</a> and
        we will respond within 30 days.
      </p>

      <h2>7. Children</h2>
      <p>
        This site is not directed at children under 13, and we do not knowingly collect personal
        information from them.
      </p>

      <h2>8. Data retention and security</h2>
      <p>
        Local preferences stay in your browser until you clear them. Server logs are kept only as
        long as needed for security and operations. We use HTTPS everywhere.
      </p>

      <h2>9. Changes to this policy</h2>
      <p>If we change how data is handled, we will update this page and the date at the top before the change takes effect.</p>

      <h2>10. Contact</h2>
      <p>
        Privacy questions: <a href="mailto:privacy@craftisle.com">privacy@craftisle.com</a>.
        General enquiries: <a href="mailto:hello@craftisle.com">hello@craftisle.com</a>.
      </p>
    </DocShell>
  )
}
