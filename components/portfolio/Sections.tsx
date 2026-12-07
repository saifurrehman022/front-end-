import Link from 'next/link'
import { ArrowUpRight, ArrowDownRight, Download } from 'lucide-react'
import Container from '@/components/layout/Container'
import { Reveal } from '@/components/motion/Motion'
import { siteConfig } from '@/lib/site'
import {
  profile, numbers, selectedWork, websites, capabilities, experience, toolkit, education, certifications,
} from '@/lib/portfolio'

const pad = (n: number) => String(n).padStart(2, '0')

function SectionLabel({ index, label, count }: { index: string; label: string; count?: number }) {
  return (
    <div className="flex items-baseline justify-between border-t border-line-2 pt-5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-fg-3">
      <span><span className="text-gold">{index}</span>&nbsp;&nbsp;{label}</span>
      {count !== undefined && <span>({pad(count)})</span>}
    </div>
  )
}

/* ---------------------------------- Hero ---------------------------------- */

export function PortfolioHero() {
  const s = siteConfig.socials
  return (
    <section className="pb-16 pt-36 md:pb-24 md:pt-44">
      <Container>
        <Reveal>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11.5px] uppercase tracking-[0.16em] text-fg-3">
            <span className="text-fg">{profile.name}</span>
            <span className="h-px w-8 bg-line-2" aria-hidden />
            <span>{profile.role}</span>
          </p>
          <h1 className="mt-8 font-syne text-[clamp(48px,8.6vw,124px)] font-normal leading-[0.98] tracking-[-0.025em] text-fg">
            Production AI,<br /> <span className="italic text-gold">built end to end.</span>
          </h1>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 md:mt-20 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <Reveal delay={0.1}>
            <p className="max-w-[56ch] font-dm text-[18px] leading-[1.7] text-fg-2 md:text-[19px]">{profile.intro}</p>
          </Reveal>
          <Reveal delay={0.18} className="flex flex-col gap-6 md:items-start">
            <p className="flex items-center gap-2.5 font-dm text-[14.5px] text-fg">
              <span className="status-dot" /> {profile.available}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Start a project <ArrowUpRight size={16} /></Link>
              {profile.cvUrl ? (
                <a href={profile.cvUrl} download className="btn-ghost"><Download size={15} /> Download CV</a>
              ) : (
                <Link href="#work" className="btn-ghost">See the work <ArrowDownRight size={16} /></Link>
              )}
            </div>
            <div className="flex gap-6 font-dm text-[14px] text-fg-2">
              {s.github && <a href={s.github} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-fg">GitHub ↗</a>}
              {s.linkedin && <a href={s.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-fg">LinkedIn ↗</a>}
              <a href={`mailto:${siteConfig.email}`} className="link-underline hover:text-fg">Email ↗</a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.24}>
          <dl className="mt-20 grid grid-cols-2 border-t border-line-2 md:grid-cols-4">
            {numbers.map((n, i) => (
              <div key={n.label} className={`py-7 ${i % 2 ? 'pl-6' : ''} ${i > 0 ? 'md:border-l md:border-line md:pl-6' : ''} ${i % 2 ? 'border-l border-line' : ''}`}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-3">{n.label}</dt>
                <dd className="mt-2 font-syne text-[clamp(40px,5vw,60px)] leading-none tracking-[-0.03em] text-fg">{n.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  )
}

/* -------------------------------- Selected work -------------------------------- */

export function WorkIndex() {
  return (
    <section id="work" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <SectionLabel index="01" label="Selected work" count={selectedWork.length} />
        <Reveal>
          <h2 className="mt-10 max-w-3xl font-syne text-[clamp(36px,5vw,64px)] leading-[1.02] tracking-[-0.03em]">
            Things I&apos;ve built <span className="italic text-gold">and shipped.</span>
          </h2>
        </Reveal>

        <ol className="mt-14 border-b border-line-2">
          {selectedWork.map((w, i) => {
            const body = (
              <div className="grid grid-cols-[40px_1fr] gap-x-4 gap-y-4 py-8 md:grid-cols-[64px_1.1fr_1fr_120px] md:gap-x-8 md:py-10">
                <span className="pt-2 font-mono text-[12px] text-fg-3">{pad(i + 1)}</span>
                <div>
                  <h3 className="font-syne text-[clamp(24px,2.6vw,34px)] leading-[1.1] tracking-[-0.02em] text-fg transition-colors duration-300 group-hover:text-gold">
                    {w.title}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-3">{w.kind}</p>
                </div>
                <div className="col-start-2 md:col-start-auto">
                  <p className="font-dm text-[15px] leading-relaxed text-fg-2">{w.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11.5px] text-fg-3">
                    {w.tags.map(t => <li key={t}>{t}</li>)}
                  </ul>
                </div>
                <div className="col-start-2 flex items-start justify-between gap-3 md:col-start-auto md:flex-col md:items-end">
                  <span className="font-mono text-[12px] text-fg-3">{w.year}</span>
                  {w.href && (
                    <span className="inline-flex items-center gap-1 font-dm text-[13px] text-fg-2 transition-colors group-hover:text-gold">
                      Case study <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  )}
                </div>
              </div>
            )
            return (
              <Reveal as="li" key={w.title} className="border-t border-line-2">
                {w.href ? <Link href={w.href} className="group block">{body}</Link> : <div className="group">{body}</div>}
              </Reveal>
            )
          })}
        </ol>

        <div className="mt-8 flex justify-end">
          <Link href="/projects" className="link-underline inline-flex items-center gap-1.5 font-dm text-[15px] text-fg">
            All case studies <ArrowUpRight size={15} />
          </Link>
        </div>
      </Container>
    </section>
  )
}

/* -------------------------------- Websites (optional) -------------------------------- */

export function WebsitesList() {
  if (websites.length === 0) return null
  return (
    <section id="websites" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <SectionLabel index="—" label="Live websites" count={websites.length} />
        <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {websites.map(w => (
            <li key={w.url} className="bg-ink">
              <a href={w.url} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col justify-between gap-6 p-6 transition-colors hover:bg-ink-2">
                <div>
                  <p className="font-syne text-[22px] leading-tight text-fg group-hover:text-gold">{w.name}</p>
                  <p className="mt-2 font-dm text-[14px] text-fg-2">{w.note}</p>
                </div>
                <p className="inline-flex items-center gap-1 font-mono text-[12px] text-fg-3">
                  {w.url.replace(/^https?:\/\//, '').replace(/\/$/, '')} <ArrowUpRight size={13} />
                </p>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ---------------------------------- What I do ---------------------------------- */

export function Capabilities() {
  return (
    <section id="services" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <SectionLabel index="02" label="What I do" count={capabilities.length} />
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-syne text-[clamp(36px,5vw,64px)] leading-[1.02] tracking-[-0.03em]">
              From model <span className="italic text-gold">to market.</span>
            </h2>
            <p className="mt-6 max-w-md font-dm text-[16.5px] leading-relaxed text-fg-2">
              The AI is often the easy part. I also build the website, the store, the API and the ads that get it in front of people.
            </p>
            <Link href="/services" className="link-underline mt-8 inline-flex items-center gap-1.5 font-dm text-[15px] text-fg">
              Services &amp; pricing <ArrowUpRight size={15} />
            </Link>
          </Reveal>
          <ul>
            {capabilities.map((c, i) => (
              <Reveal as="li" key={c.title} className="grid grid-cols-[40px_1fr] gap-4 border-t border-line py-7 first:border-t-0 first:pt-0">
                <span className="pt-1.5 font-mono text-[12px] text-fg-3">{pad(i + 1)}</span>
                <div>
                  <h3 className="font-syne text-[24px] leading-tight tracking-[-0.01em] text-fg">{c.title}</h3>
                  <p className="mt-2.5 max-w-[60ch] font-dm text-[15.5px] leading-relaxed text-fg-2">{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------- Experience ---------------------------------- */

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <SectionLabel index="03" label="Experience" count={experience.length} />
        <Reveal>
          <h2 className="mt-10 max-w-3xl font-syne text-[clamp(36px,5vw,64px)] leading-[1.02] tracking-[-0.03em]">
            Where I&apos;ve <span className="italic text-gold">worked.</span>
          </h2>
        </Reveal>
        <ol className="mt-14">
          {experience.map(e => (
            <Reveal as="li" key={e.role + e.org} className="grid grid-cols-1 gap-3 border-t border-line-2 py-8 md:grid-cols-[220px_1fr_1.2fr] md:gap-8">
              <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-fg-3 md:pt-1.5">{e.period}</p>
              <div>
                <h3 className="font-syne text-[23px] leading-tight text-fg">{e.role}</h3>
                <p className="mt-1 font-dm text-[14.5px] text-fg-2">{e.org}</p>
              </div>
              <ul className="flex flex-col gap-2">
                {e.points.map(p => (
                  <li key={p} className="font-dm text-[15px] leading-relaxed text-fg-2">{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}

/* ---------------------------------- Toolkit & education ---------------------------------- */

export function Toolkit() {
  return (
    <section id="toolkit" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <SectionLabel index="04" label="Toolkit & education" />
        <div className="mt-10 grid grid-cols-1 gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <dl className="flex flex-col">
            {toolkit.map(t => (
              <Reveal key={t.group} className="grid grid-cols-1 gap-2 border-b border-line py-5 first:pt-0 sm:grid-cols-[170px_1fr] sm:gap-6">
                <dt className="font-syne text-[19px] italic text-fg">{t.group}</dt>
                <dd className="font-dm text-[15px] leading-relaxed text-fg-2">{t.items.join(' · ')}</dd>
              </Reveal>
            ))}
          </dl>
          <Reveal className="flex flex-col gap-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-3">Education</p>
              <p className="mt-3 font-syne text-[24px] leading-tight text-fg">{education.degree}</p>
              <p className="mt-1 font-dm text-[15px] text-fg-2">{education.school} · {education.year}</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-3">Certifications</p>
              <ul className="mt-3 flex flex-col">
                {certifications.map(c => (
                  <li key={c.name} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                    <span className="font-dm text-[15px] text-fg">{c.name}</span>
                    <span className="shrink-0 font-mono text-[11.5px] text-fg-3">{c.by}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-3">Languages</p>
              <p className="mt-3 font-dm text-[15px] text-fg">English, Urdu</p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------- Contact ---------------------------------- */

export function ContactBlock() {
  return (
    <section id="contact" className="scroll-mt-20 pb-24 pt-16 md:pb-32 md:pt-24">
      <Container>
        <SectionLabel index="05" label="Contact" />
        <Reveal>
          <h2 className="mt-12 max-w-[14ch] font-syne text-[clamp(48px,8vw,112px)] leading-[1] tracking-[-0.025em]">
            Let&apos;s build something <span className="italic text-gold">worth shipping.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <a href={`mailto:${siteConfig.email}`} className="link-underline font-syne text-[clamp(24px,3.2vw,40px)] text-fg hover:text-gold">
            {siteConfig.email}
          </a>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">Send a brief <ArrowUpRight size={16} /></Link>
            {siteConfig.socials.linkedin && (
              <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">LinkedIn <ArrowUpRight size={15} /></a>
            )}
          </div>
        </Reveal>
        <p className="mt-6 font-dm text-[14px] text-fg-3">{siteConfig.responseTime} · {profile.location}</p>
      </Container>
    </section>
  )
}
