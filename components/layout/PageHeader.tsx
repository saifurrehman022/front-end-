import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import Container from './Container'
import { Reveal } from '@/components/motion/Motion'
import { videos } from '@/lib/media'

export default function PageHeader({
  eyebrow,
  title,
  accent,
  sub,
  crumbs,
  children,
}: {
  eyebrow: string
  title: string
  accent?: string
  sub?: string
  crumbs: { name: string; href?: string }[]
  video?: keyof typeof videos
  children?: React.ReactNode
}) {
  return (
    <section className="relative border-b border-line-2 pb-16 pt-36 lg:pb-20 lg:pt-44">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 font-dm text-sm text-fg-3">
          {crumbs.map((c, i) => (
            <span key={c.name} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight size={14} />}
              {c.href ? <Link href={c.href} className="hover:text-fg">{c.name}</Link> : <span className="text-fg-2" aria-current="page">{c.name}</span>}
            </span>
          ))}
        </nav>
        <Reveal className="max-w-4xl">
          <p className="eyebrow mb-5">{eyebrow}</p>
          <h1 className="h-display text-[clamp(40px,6.4vw,84px)] leading-[1.02]">
            {title} {accent && <span className="text-gradient">{accent}</span>}
          </h1>
          {sub && <p className="mt-6 max-w-2xl font-dm text-lg leading-relaxed text-fg-2">{sub}</p>}
          {children}
        </Reveal>
      </Container>
    </section>
  )
}
