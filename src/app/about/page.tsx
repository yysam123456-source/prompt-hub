import type { Metadata } from 'next'
import { DocShell } from '@/components/DocShell'

const SITE = 'https://imgprompt.craftisle.com'

export const metadata: Metadata = {
  title: 'About',
  description: 'About Prompt Hub — a free library of AI image prompts.',
  alternates: { canonical: `${SITE}/about/` },
}

export default function AboutPage() {
  return (
    <DocShell title="About Prompt Hub">
      <p>
        Prompt Hub collects, organises and translates AI image prompts so that you can find a good
        starting point in seconds instead of scrolling through threads. Every prompt is free to
        copy — no signup, no paywall.
      </p>
      <p>
        The library spans 16,000+ prompts across categories such as graphic design, photography,
        anime, character art, illustration, e-commerce, sci-fi and branding. Prompts are indexed by
        category and searchable by keyword, and each one can be copied with a single click.
      </p>
      <h2>Where the prompts come from</h2>
      <p>
        Prompts are collected from publicly shared collections, including{' '}
        <a href="https://youmind.com/gpt-image-2-prompts" target="_blank" rel="noopener noreferrer">YouMind</a>{' '}
        and{' '}
        <a href="https://prompts.sorry.ink" target="_blank" rel="noopener noreferrer">Image-Prompts</a>,
        and are attributed in the footer. We remove broken entries and keep the categories tidy.
      </p>
      <h2>How we keep it free</h2>
      <p>
        Prompt Hub is free and funded by advertising. Ads never change which prompts are listed or
        how they are ranked. See the <a href="/privacy/">Privacy Policy</a> for what data is processed.
      </p>
      <h2>Get in touch</h2>
      <p>
        Found a prompt that should be removed, or a category that is missing? Email{' '}
        <a href="mailto:hello@craftisle.com">hello@craftisle.com</a>.
      </p>
    </DocShell>
  )
}
