import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { Button, LogoMark } from './ui'
import ThemeToggle from './ThemeToggle'
import { getWhatsAppLink } from '../config/whatsapp'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Industries', href: '#industries' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-paper-border bg-paper/90 backdrop-blur dark:border-ink-border dark:bg-ink/90'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-page flex h-20 items-center justify-between">
        <a href="#top" className="flex items-center">
          <LogoMark className="h-9 w-auto sm:h-10" />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-paper-text/80 transition-colors hover:text-lead-600 dark:text-ink-text/80 dark:hover:text-spring-400"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button
            as="a"
            href={getWhatsAppLink("Hi RoiLink Services, I'd like to book a consultation.")}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            className="px-5 py-2.5 text-sm"
          >
            Book a consultation
            <ArrowRight size={14} />
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-paper-border text-paper-text dark:border-ink-border dark:text-ink-text"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-paper-border bg-paper px-6 py-6 dark:border-ink-border dark:bg-ink lg:hidden">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base text-paper-text dark:text-ink-text"
              >
                {link.label}
              </a>
            ))}
            <Button
              as="a"
              href={getWhatsAppLink("Hi RoiLink Services, I'd like to book a consultation.")}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              onClick={() => setOpen(false)}
              className="mt-2 justify-center"
            >
              Book a consultation
              <ArrowRight size={14} />
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
