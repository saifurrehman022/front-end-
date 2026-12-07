import Link from 'next/link'
import { profile } from '@/lib/portfolio'

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <Link href="/" aria-label={`${profile.name}, home`} className={`group flex items-baseline gap-2 ${className}`}>
      <span className="font-syne text-[21px] font-normal tracking-[-0.02em] text-fg">
        Saif <span className="italic text-gold">Ur</span> Rehman
      </span>
      <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.16em] text-fg-3 sm:inline">AI Engineer</span>
    </Link>
  )
}
