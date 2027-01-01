import type { ReactNode } from 'react'
import Link from 'next/link'

const LINKS = [
  { href: '/privacy/', label: 'Privacy Policy' },
  { href: '/terms/', label: 'Terms of Service' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
]

export function DocShell({
  title,
  intro,
  children,
}: {
  title: string
  intro?: string
  children: ReactNode
}) {
  return (
    <main className="min-h-screen px-4 pb-20 pt-10">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-purple-400 hover:text-purple-300">
          &larr; Prompt Hub home
        </Link>
        <article className="mt-6 rounded-2xl border border-zinc-800/70 bg-zinc-900/40 p-6 sm:p-10">
          <h1 className="text-3xl font-bold text-zinc-100 sm:text-4xl">{title}</h1>
          <p className="mt-2 text-xs text-zinc-500">Last updated: January 1, 2027</p>
          {intro ? <p className="mt-6 text-zinc-300">{intro}</p> : null}
          <div className="mt-6 space-y-6 text-zinc-300 [&_a]:text-purple-400 [&_a:hover]:text-purple-300 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-zinc-100 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
            {children}
          </div>
          <nav className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-zinc-800/70 pt-6 text-sm text-zinc-500">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-purple-300">
                {l.label}
              </Link>
            ))}
          </nav>
        </article>
      </div>
    </main>
  )
}
