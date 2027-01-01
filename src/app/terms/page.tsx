import type { Metadata } from 'next'
import { DocShell } from '@/components/DocShell'

const SITE = 'https://imgprompt.craftisle.com'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The rules for using Prompt Hub.',
  alternates: { canonical: `${SITE}/terms/` },
}

export default function TermsPage() {
  return (
    <DocShell title="Terms of Service">
      <h2>1. Acceptance of terms</h2>
      <p>
        By accessing imgprompt.craftisle.com (the &ldquo;Service&rdquo;), operated as part of
        Craftisle, you agree to these Terms of Service. If you do not agree, please do not use the
        Service.
      </p>

      <h2>2. What the Service is</h2>
      <p>
        Prompt Hub provides a free, searchable library of text prompts for AI image generation. The
        Service is provided free of charge and may be changed, suspended or discontinued at any time.
      </p>

      <h2>3. Acceptable use</h2>
      <ul>
        <li>Do not attempt to disrupt, overload, scrape at abusive rates, or reverse engineer the Service.</li>
        <li>Do not use prompts from this site to generate unlawful, hateful, or harmful content.</li>
        <li>Do not use the Service where doing so would break the law that applies to you.</li>
      </ul>

      <h2>4. Content and intellectual property</h2>
      <p>
        The site design, text and original code are owned by Craftisle. Prompts are collected from
        publicly shared sources (credited in the footer) and are presented for personal and
        commercial creative use; images you generate belong to you and your AI provider&apos;s terms.
        If you believe something infringes your rights, contact{' '}
        <a href="mailto:hello@craftisle.com">hello@craftisle.com</a> and we will act promptly.
      </p>

      <h2>5. Advertising and third-party links</h2>
      <p>
        The Service is supported by advertising (see our <a href="/privacy/">Privacy Policy</a>) and
        may link to third-party websites. We are not responsible for the content or practices of
        those sites.
      </p>

      <h2>6. Disclaimer of warranties</h2>
      <p>
        The Service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without
        warranties of any kind. Prompts are shared as-is; results depend on the model you use.
      </p>

      <h2>7. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, Craftisle is not liable for any indirect, incidental
        or consequential damages arising from your use of the Service.
      </p>

      <h2>8. Changes</h2>
      <p>We may update these terms. Continued use after an update means you accept the revised terms.</p>

      <h2>9. Contact</h2>
      <p>Questions about these terms: <a href="mailto:hello@craftisle.com">hello@craftisle.com</a>.</p>
    </DocShell>
  )
}
