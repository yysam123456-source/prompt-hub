import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import CategoryBrowser from '@/components/CategoryBrowser'
import { CATEGORY_ORDER, getCategoryConfig } from '@/lib/categories'

const SITE = 'https://imgprompt.craftisle.com'

// This hub had no metadata at all until now: it was a 'use client' file, files
// marked 'use client' cannot export `metadata`, so the page inherited the root
// layout's title while being linked from the home page and from all 16 pillar
// pages. It is now a Server Component that owns its own title + canonical.
export const metadata: Metadata = {
  title: 'Browse AI Image Prompts by Category',
  description:
    'Browse AI image prompts by category — graphic design, photography, anime, character, illustration, e-commerce, sci-fi, branding and 8 more. Copy free.',
  alternates: {
    canonical: `${SITE}/category/`,
  },
  openGraph: {
    title: 'Browse AI Image Prompts by Category | Prompt Hub',
    description:
      'Browse AI image prompts by category — graphic design, photography, anime, character, illustration, e-commerce, sci-fi, branding and more.',
    url: `${SITE}/category/`,
    type: 'website',
  },
  robots: { index: true, follow: true },
}

export default function CategoryHubPage() {
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Categories', item: `${SITE}/category/` },
    ],
  }

  const collectionLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'AI Image Prompts by Category',
    description:
      'An index of every AI image prompt category on Prompt Hub, linking to each curated collection.',
    url: `${SITE}/category/`,
    hasPart: CATEGORY_ORDER.map((slug) => {
      const cfg = getCategoryConfig(slug)
      return {
        '@type': 'CollectionPage',
        name: `${cfg.label} Image Prompts`,
        url: `${SITE}/category/${slug}/`,
      }
    }),
  }

  return (
    <main className="min-h-screen bg-zinc-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }}
      />

      <nav className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl flex items-center gap-4 px-4 py-3">
          <Link href="/" className="flex items-center gap-2 shrink-0 group">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm transition-transform group-hover:scale-105">
              P
            </div>
            <span className="text-lg font-bold text-zinc-100 hidden sm:block">Prompt Hub</span>
          </Link>
          <div className="h-5 w-px bg-zinc-800" />
          <span className="text-sm text-zinc-400">Categories</span>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-12">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-sm text-zinc-500"
        >
          <Link href="/" className="transition-colors hover:text-purple-400">
            Home
          </Link>
          <span>/</span>
          <span className="text-zinc-300">Categories</span>
        </nav>

        <header className="mb-10">
          <h1 className="text-3xl font-bold text-zinc-100 sm:text-4xl">
            Browse AI Image Prompts by Category
          </h1>
          {/* Static, crawlable copy. The old version of this page had a client-only
              body, so a no-JS crawler saw an empty skeleton with zero outbound links. */}
          <p className="mt-3 max-w-3xl text-zinc-400">
            Every prompt on Prompt Hub is filed under one of {CATEGORY_ORDER.length} categories.
            Pick a category to open its full curated collection — each one has a written
            introduction, FAQ and a browsable grid — or scroll down to browse all prompts and
            sort them by latest, trending or most liked.
          </p>
        </header>

        {/* Server-rendered category index. These are plain anchors in the static HTML,
            which is what lets the hub actually pass link equity to the 16 pillar pages. */}
        <section className="mb-16" aria-label="Categories">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {CATEGORY_ORDER.map((slug) => {
              const cfg = getCategoryConfig(slug)
              return (
                <Link
                  key={slug}
                  href={`/category/${slug}/`}
                  className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 transition-all hover:border-purple-500/50 hover:bg-zinc-900"
                >
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${cfg.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-20`}
                  />
                  <div className="relative flex items-center gap-3">
                    <span className="text-2xl" aria-hidden="true">
                      {cfg.emoji}
                    </span>
                    <span className="font-medium text-zinc-200 transition-colors group-hover:text-white">
                      {cfg.label}
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        {/* 2027-01-01：/category/ 索引页静态正文只有 117 词（全站最薄的公开页之一）。
            在 16 个分类卡片之后补一段服务端说明与 3 条 FAQ，并把 FAQPage 结构化数据落到静态 HTML。 */}
        <section className="mb-16 max-w-3xl" aria-labelledby="how-categories-work">
          <h2 id="how-categories-work" className="text-2xl font-bold text-zinc-100 mb-4">
            How the categories are organised
          </h2>
          <p className="text-zinc-400 mb-4">
            Every prompt in Prompt Hub belongs to exactly one category — the discipline it was written
            for, such as photography, illustration, product shots or UI mockups. A prompt can also carry
            several style and scene tags, which is what the search box matches on when you want, for
            example, a watercolour version of a product photo.
          </p>
          <p className="text-zinc-400 mb-4">
            Each category page has a written introduction explaining what the category is good for, a
            short FAQ, a browsable image grid and a compact index linking every prompt in that category.
            If you are not sure where to start, open the category closest to what the picture is for;
            browsing a category is usually faster than guessing keywords.
          </p>
          <p className="text-zinc-400 mb-10">
            Every prompt is free to copy and needs no account. Templates are a separate section: they
            describe a reusable structure for a whole family of images rather than one finished prompt,
            and are linked from the navigation bar at the top of this site.
          </p>

          <h2 className="text-2xl font-bold text-zinc-100 mb-4">Frequently asked questions</h2>
          <dl className="space-y-5">
            <div>
              <dt className="font-semibold text-zinc-200">Which category should I start with?</dt>
              <dd className="mt-1 text-zinc-400">
                Start from the output you need: a photograph goes to photography, a logo or icon to the
                logo and icon categories, a screenshot mockup to the UI or tech categories. If a prompt
                does not fit, the Other category collects mixed-media ideas.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-200">Can one prompt appear in two categories?</dt>
              <dd className="mt-1 text-zinc-400">
                No. Each prompt is filed under one category so the counts stay honest. Cross-category
                discovery is done through tags and the search box rather than duplicate listings.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-200">Do I need an account to copy a prompt?</dt>
              <dd className="mt-1 text-zinc-400">
                No account, no sign-up and no payment. Open a prompt, copy the text and paste it into any
                image model. The full text is shown on the page, so it also works with browser
                translation or a plain text copy.
              </dd>
            </div>
          </dl>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Which category should I start with?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Start from the output you need: a photograph goes to photography, a logo or icon to the logo and icon categories, a screenshot mockup to the UI or tech categories. If a prompt does not fit, the Other category collects mixed-media ideas.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can one prompt appear in two categories?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "No. Each prompt is filed under one category so the counts stay honest. Cross-category discovery is done through tags and the search box rather than duplicate listings.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Do I need an account to copy a prompt?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "No account, no sign-up and no payment. Open a prompt, copy the text and paste it into any image model.",
                  },
                },
              ],
            }),
          }}
        />

        <Suspense
          fallback={
            <div className="py-20 text-center text-zinc-400">Loading prompts…</div>
          }
        >
          <CategoryBrowser />
        </Suspense>
      </div>
    </main>
  )
}
