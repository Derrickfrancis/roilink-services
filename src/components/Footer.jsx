import { Linkedin, Mail, Twitter } from 'lucide-react'
import { LogoMark } from './ui'
import { getWhatsAppLink } from '../config/whatsapp'

const footerLinks = {
  Company: [
    { label: 'About', href: '#about' },
    { label: 'Process', href: '#process' },
    { label: 'Industries', href: '#industries' },
  ],
  Services: [
    { label: 'Integration & automation', href: '#services' },
    { label: 'BI & dashboards', href: '#services' },
    { label: 'Managed data services', href: '#services' },
  ],
  Resources: [
    { label: 'FAQ', href: '#' },
    { label: 'Privacy policy', href: '#' },
    { label: 'Terms of service', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-paper-border bg-paper-surface dark:border-ink-border dark:bg-ink-surface">
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
        <div>
          <a href="#top" className="inline-flex items-center">
            <LogoMark className="h-9 w-auto" />
          </a>
          <p className="mt-4 max-w-xs text-sm text-paper-muted dark:text-ink-muted">
            RoiLink Services Limited — intelligent data solutions that link your systems to
            measurable returns.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href="#"
              aria-label="RoiLink on LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-paper-border text-paper-muted transition-colors hover:border-lead-400 hover:text-lead-600 dark:border-ink-border dark:text-ink-muted dark:hover:border-spring-400 dark:hover:text-spring-400"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="#"
              aria-label="RoiLink on Twitter"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-paper-border text-paper-muted transition-colors hover:border-lead-400 hover:text-lead-600 dark:border-ink-border dark:text-ink-muted dark:hover:border-spring-400 dark:hover:text-spring-400"
            >
              <Twitter size={16} />
            </a>
            <a
              href="mailto:hello@roilinkservices.com"
              aria-label="Email RoiLink"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-paper-border text-paper-muted transition-colors hover:border-lead-400 hover:text-lead-600 dark:border-ink-border dark:text-ink-muted dark:hover:border-spring-400 dark:hover:text-spring-400"
            >
              <Mail size={16} />
            </a>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with RoiLink on WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-paper-border text-paper-muted transition-colors hover:border-lead-400 hover:text-lead-600 dark:border-ink-border dark:text-ink-muted dark:hover:border-spring-400 dark:hover:text-spring-400"
            >
              <svg viewBox="0 0 32 32" width={16} height={16} fill="currentColor" aria-hidden="true">
                <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.386.702 4.607 1.912 6.474L4 29l7.72-1.874A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.8a9.75 9.75 0 0 1-4.98-1.365l-.357-.213-4.583 1.113 1.13-4.47-.232-.366A9.76 9.76 0 0 1 5.2 15c0-5.95 4.85-10.8 10.804-10.8 5.95 0 10.796 4.85 10.796 10.8s-4.846 10.8-10.796 10.8Zm5.93-8.09c-.325-.163-1.923-.95-2.222-1.058-.298-.108-.515-.163-.732.163-.217.325-.84 1.057-1.03 1.275-.19.217-.38.244-.706.081-.325-.163-1.373-.505-2.615-1.611-.967-.862-1.62-1.927-1.81-2.252-.19-.325-.02-.5.143-.663.147-.146.325-.38.488-.57.163-.19.217-.325.325-.542.108-.217.054-.407-.027-.57-.081-.163-.732-1.763-1.003-2.414-.264-.634-.532-.548-.732-.558l-.624-.011a1.198 1.198 0 0 0-.868.407c-.298.325-1.138 1.112-1.138 2.712 0 1.6 1.165 3.145 1.328 3.362.163.217 2.293 3.5 5.556 4.91.777.336 1.383.536 1.856.686.78.248 1.489.213 2.05.13.626-.094 1.923-.786 2.194-1.545.27-.76.27-1.41.19-1.546-.081-.135-.298-.217-.623-.38Z" />
              </svg>
            </a>
          </div>
        </div>

        {Object.entries(footerLinks).map(([heading, items]) => (
          <div key={heading}>
            <h3 className="font-mono text-xs uppercase tracking-wider text-paper-muted dark:text-ink-muted">
              {heading}
            </h3>
            <ul className="mt-4 space-y-3">
              {items.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-paper-text/80 transition-colors hover:text-lead-600 dark:text-ink-text/80 dark:hover:text-spring-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-paper-border py-6 dark:border-ink-border">
        <div className="container-page flex flex-col items-center justify-between gap-4 text-xs text-paper-muted dark:text-ink-muted sm:flex-row">
          <p>© {new Date().getFullYear()} RoiLink Services Limited. All rights reserved.</p>
          <p>hello@roilinkservices.com</p>
        </div>
      </div>
    </footer>
  )
}
