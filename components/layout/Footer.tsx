import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Container from './Container'
import { siteConfig } from '@/lib/site'
import { profile } from '@/lib/portfolio'

const linkCls = 'link-underline font-dm text-[14px] text-fg-2 transition-colors hover:text-fg'
const headCls = 'mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-3'

export default function Footer() {
  const s = siteConfig.socials
  const socials = [
    { href: s.github, label: 'GitHub' },
    { href: s.linkedin, label: 'LinkedIn' },
    { href: s.x, label: 'X' },
    { href: s.youtube, label: 'YouTube' },
  ].filter(x => x.href)

  return (
    <footer className="border-t border-line-2">
      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <p className="font-syne text-[clamp(28px,3.4vw,40px)] leading-[1.1] tracking-[-0.02em] text-fg">
              Have a project in mind? <br />
              <a href={`mailto:${siteConfig.email}`} className="italic text-gold link-underline">{siteConfig.email}</a>
            </p>
            <p className="mt-5 flex items-center gap-2 font-dm text-[14px] text-fg-3">
              <span className="status-dot" /> {profile.available}
            </p>
          </div>
          <div>
            <h2 className={headCls}>Site</h2>
            <ul className="flex flex-col gap-2.5">
              {[['Work', '/#work'], ['Services', '/services'], ['Case studies', '/projects'], ['Writing', '/blog'], ['About', '/about'], ['Contact', '/contact']].map(([l, h]) => (
                <li key={h}><Link href={h} className={linkCls}>{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={headCls}>Elsewhere</h2>
            <ul className="flex flex-col gap-2.5">
              {socials.map(x => (
                <li key={x.label}>
                  <a href={x.href} target="_blank" rel="noopener noreferrer" className={`${linkCls} inline-flex items-center gap-1`}>{x.label} <ArrowUpRight size={13} /></a>
                </li>
              ))}
              <li><Link href="/feed.xml" className={linkCls}>RSS</Link></li>
            </ul>
          </div>
          <div>
            <h2 className={headCls}>Studio</h2>
            <p className="font-dm text-[14px] leading-relaxed text-fg-2">
              Client work is delivered through {siteConfig.name}.
            </p>
            <p className="mt-2 font-dm text-[14px] text-fg-3">{siteConfig.responseTime}</p>
            <Link href="/auth/login" className={`${linkCls} mt-3 inline-block`}>Client login</Link>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-line pt-8 font-dm text-[12.5px] text-fg-3 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. {profile.location}.</p>
          <div className="flex items-center gap-5">
            <Link href="/legal/privacy" className="hover:text-fg">Privacy</Link>
            <Link href="/legal/terms" className="hover:text-fg">Terms</Link>
            <Link href="/sitemap.xml" className="hover:text-fg">Sitemap</Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}
