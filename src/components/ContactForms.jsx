import { useState } from 'react'
import { ArrowRight, CheckCircle2, Mail, MessageSquare } from 'lucide-react'
import { SectionHeading, Button } from './ui'
import Reveal from './Reveal'
import { getWhatsAppLink } from '../config/whatsapp'

function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | success

  function handleSubmit(e) {
    e.preventDefault()
    if (!email) return
    // TODO: wire this up to your email provider (e.g. Mailchimp, ConvertKit,
    // Formspree) — this currently just confirms the submission in the UI.
    setStatus('success')
  }

  return (
    <div className="card h-full rounded-2xl p-7 sm:p-8">
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-lead-50 text-lead-600 dark:bg-ink-border dark:text-spring-400">
        <Mail size={20} />
      </div>
      <h3 className="mt-5 font-display text-lg font-medium text-paper-text dark:text-ink-text">
        Join the newsletter
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-paper-muted dark:text-ink-muted">
        Occasional notes on data, automation and reporting — no spam, unsubscribe any time.
      </p>

      {status === 'success' ? (
        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-lead-200 bg-lead-50 p-4 text-sm text-lead-700 dark:border-spring-400/30 dark:bg-spring-400/10 dark:text-spring-400">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          <span>You&rsquo;re on the list. Thanks for subscribing!</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-full border border-paper-border bg-paper px-5 py-3 text-sm text-paper-text placeholder:text-paper-muted focus:border-lead-500 focus:outline-none focus:ring-2 focus:ring-lead-500/20 dark:border-ink-border dark:bg-ink dark:text-ink-text dark:placeholder:text-ink-muted dark:focus:border-spring-400 dark:focus:ring-spring-400/20"
          />
          <Button type="submit" variant="primary" className="justify-center whitespace-nowrap">
            Subscribe
            <ArrowRight size={16} />
          </Button>
        </form>
      )}
    </div>
  )
}

function MessageForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name || !form.message) return
    // No backend on this site yet, so we hand the message straight to
    // WhatsApp with the details pre-filled — swap this out for a real
    // form endpoint (Formspree, EmailJS, your own API) whenever you're ready.
    const text = `Hi RoiLink Services, my name is ${form.name}${
      form.email ? ` (${form.email})` : ''
    }.\n\n${form.message}`
    window.open(getWhatsAppLink(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="card h-full rounded-2xl p-7 sm:p-8">
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-lead-50 text-lead-600 dark:bg-ink-border dark:text-spring-400">
        <MessageSquare size={20} />
      </div>
      <h3 className="mt-5 font-display text-lg font-medium text-paper-text dark:text-ink-text">
        Send us a message
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-paper-muted dark:text-ink-muted">
        Tell us what you&rsquo;re working with — we&rsquo;ll reply over WhatsApp.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <div>
          <label htmlFor="msg-name" className="sr-only">
            Your name
          </label>
          <input
            id="msg-name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full rounded-full border border-paper-border bg-paper px-5 py-3 text-sm text-paper-text placeholder:text-paper-muted focus:border-lead-500 focus:outline-none focus:ring-2 focus:ring-lead-500/20 dark:border-ink-border dark:bg-ink dark:text-ink-text dark:placeholder:text-ink-muted dark:focus:border-spring-400 dark:focus:ring-spring-400/20"
          />
        </div>
        <div>
          <label htmlFor="msg-email" className="sr-only">
            Email (optional)
          </label>
          <input
            id="msg-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email (optional)"
            className="w-full rounded-full border border-paper-border bg-paper px-5 py-3 text-sm text-paper-text placeholder:text-paper-muted focus:border-lead-500 focus:outline-none focus:ring-2 focus:ring-lead-500/20 dark:border-ink-border dark:bg-ink dark:text-ink-text dark:placeholder:text-ink-muted dark:focus:border-spring-400 dark:focus:ring-spring-400/20"
          />
        </div>
        <div>
          <label htmlFor="msg-message" className="sr-only">
            Message
          </label>
          <textarea
            id="msg-message"
            name="message"
            required
            rows={3}
            value={form.message}
            onChange={handleChange}
            placeholder="What do you need help with?"
            className="w-full rounded-2xl border border-paper-border bg-paper px-5 py-3 text-sm text-paper-text placeholder:text-paper-muted focus:border-lead-500 focus:outline-none focus:ring-2 focus:ring-lead-500/20 dark:border-ink-border dark:bg-ink dark:text-ink-text dark:placeholder:text-ink-muted dark:focus:border-spring-400 dark:focus:ring-spring-400/20"
          />
        </div>
        <Button type="submit" variant="primary" className="justify-center">
          Send via WhatsApp
          <ArrowRight size={16} />
        </Button>
      </form>
    </div>
  )
}

export default function ContactForms() {
  return (
    <section id="get-in-touch" className="container-page py-20 sm:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Get in touch"
          title="Two quick ways to reach us."
          description="Subscribe for occasional updates, or send us a message directly — whichever suits you."
        />
      </Reveal>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <NewsletterForm />
        </Reveal>
        <Reveal delay={80}>
          <MessageForm />
        </Reveal>
      </div>
    </section>
  )
}
