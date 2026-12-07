'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { cn, getToken, clearTokens } from '@/lib/utils'
import { siteConfig } from '@/lib/site'
import Logo from './Logo'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [loggedIn, setLoggedIn] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    setOpen(false)
    setLoggedIn(!!getToken())
  }, [pathname])

  const logout = () => {
    clearTokens()
    setLoggedIn(false)
    router.push('/')
  }

  const isActive = (href: string) => !href.includes('#') && href !== '/' && pathname.startsWith(href)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={cn('transition-all duration-500', scrolled || open ? 'border-b border-line bg-ink/90 backdrop-blur-xl' : 'border-b border-transparent bg-transparent')}>
        <div className="mx-auto flex h-[72px] max-w-site items-center justify-between px-5 sm:px-8">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {siteConfig.nav.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className={cn('link-underline font-dm text-[14px] transition-colors', isActive(l.href) ? 'text-fg' : 'text-fg-2 hover:text-fg')}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            {loggedIn ? (
              <>
                <Link href="/dashboard" className="font-dm text-[14px] text-fg-2 hover:text-fg">Dashboard</Link>
                <button type="button" onClick={logout} className="font-dm text-[14px] text-fg-2 hover:text-fg">Sign out</button>
              </>
            ) : (
              <Link href="/auth/login" className="font-dm text-[14px] text-fg-3 hover:text-fg">Client login</Link>
            )}
            <Link href="/contact" className="btn-primary h-10 px-5 text-[14px]">
              Let&apos;s talk <ArrowUpRight size={15} />
            </Link>
          </div>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line-2 text-fg lg:hidden"
            onClick={() => setOpen(v => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <div id="mobile-menu" className={cn('overflow-y-auto transition-all duration-300 lg:hidden', open ? 'max-h-[calc(100svh-72px)] opacity-100' : 'pointer-events-none max-h-0 opacity-0')}>
          <nav aria-label="Mobile" className="flex flex-col px-5 pb-6">
            {siteConfig.nav.map(l => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b border-line py-4 font-syne text-2xl text-fg">
                {l.label}
              </Link>
            ))}
            <div className="mt-5 grid grid-cols-2 gap-2">
              {loggedIn ? (
                <>
                  <Link href="/dashboard" className="btn-ghost h-11 px-4 text-sm">Dashboard</Link>
                  <button type="button" onClick={logout} className="btn-ghost h-11 px-4 text-sm">Sign out</button>
                </>
              ) : (
                <>
                  <Link href="/auth/login" className="btn-ghost h-11 px-4 text-sm">Client login</Link>
                  <Link href="/contact" className="btn-primary h-11 px-4 text-sm">Let&apos;s talk</Link>
                </>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
