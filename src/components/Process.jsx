import { SectionHeading } from './ui'
import Reveal from './Reveal'

const steps = [
  {
    n: '01',
    title: 'Discover',
    description: 'We map your current systems, data flows, and reporting gaps in a short, focused audit.',
  },
  {
    n: '02',
    title: 'Connect',
    description: 'Your data sources are integrated into one governed pipeline — no manual exports required.',
  },
  {
    n: '03',
    title: 'Build',
    description: 'We design dashboards and automations mapped to the decisions your team makes weekly.',
  },
  {
    n: '04',
    title: 'Grow',
    description: 'We monitor, refine, and expand the system as your business scales, with a team on call.',
  },
]

export default function Process() {
  return (
    <section id="process" className="bg-paper-surface py-20 dark:bg-ink-surface sm:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading eyebrow="How it works" title="A four-step engagement, not a black box." />
        </Reveal>

        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-paper-border dark:bg-ink-border lg:block"
          />
          {steps.map((step, i) => (
            <Reveal key={step.n} delay={i * 100} className="relative">
              <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-lead-300 bg-paper font-mono text-sm text-lead-700 dark:border-spring-400/40 dark:bg-ink dark:text-spring-400">
                {step.n}
              </span>
              <h3 className="mt-5 font-display text-lg font-medium text-paper-text dark:text-ink-text">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-paper-muted dark:text-ink-muted">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
