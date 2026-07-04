import { ArrowRight, PlayCircle } from 'lucide-react'
import { Button, Eyebrow } from './ui'
import LinkDiagram from './LinkDiagram'
import Reveal from './Reveal'
import { getWhatsAppLink } from '../config/whatsapp'

const proofPoints = [
  { value: '120+', label: 'integrations shipped' },
  { value: '38%', label: 'avg. reporting time saved' },
  { value: '24/7', label: 'pipelines monitored' },
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-lead-200/40 blur-3xl dark:bg-spring-400/10" />
      </div>

      <div className="container-page grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <Reveal>
          <Eyebrow>Intelligent Data Solutions</Eyebrow>
          <h1 className="mt-5 font-display text-4xl font-medium leading-[1.08] tracking-tight text-paper-text dark:text-ink-text sm:text-5xl lg:text-[3.4rem]">
            Every data point,
            <br />
            linked to a return.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-paper-muted dark:text-ink-muted">
            RoiLink Services Limited connects your systems, cleans up the mess in between, and
            builds the reporting your team actually opens — so every dashboard ties back to a
            decision, and every decision ties back to ROI.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button
              as="a"
              href={getWhatsAppLink("Hi RoiLink Services, I'd like to book a data audit.")}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              Book a data audit
              <ArrowRight size={16} />
            </Button>
            <Button as="a" href="#process" variant="secondary">
              <PlayCircle size={16} />
              See how it works
            </Button>
          </div>

          <div className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-paper-border pt-6 dark:border-ink-border">
            {proofPoints.map((p) => (
              <div key={p.label}>
                <p className="font-mono text-xl font-medium text-paper-text dark:text-ink-text">
                  {p.value}
                </p>
                <p className="mt-1 text-xs text-paper-muted dark:text-ink-muted">{p.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <LinkDiagram />
        </Reveal>
      </div>
    </section>
  )
}
