import type { Metadata } from 'next'
import { DocShell } from '@/components/DocShell'

const SITE = 'https://imgprompt.craftisle.com'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Prompt Hub.',
  alternates: { canonical: `${SITE}/contact/` },
}

export default function ContactPage() {
  return (
    <DocShell title="Contact">
      <p>We read every message. Pick the address that fits best:</p>
      <ul>
        <li><strong>General questions, bug reports, prompt suggestions</strong><br /><a href="mailto:hello@craftisle.com">hello@craftisle.com</a></li>
        <li><strong>Privacy and data requests</strong><br /><a href="mailto:privacy@craftisle.com">privacy@craftisle.com</a></li>
      </ul>
      <h2>What to include</h2>
      <ul>
        <li>The exact page URL (for example https://imgprompt.craftisle.com/prompt/...).</li>
        <li>What you expected and what happened instead.</li>
        <li>Your browser and device, if the issue looks visual.</li>
      </ul>
      <p>We usually reply within 2&ndash;3 business days.</p>
    </DocShell>
  )
}
