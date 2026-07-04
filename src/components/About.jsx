import { CheckCircle2 } from 'lucide-react'
import { DuotoneImage, SectionHeading } from './ui'
import Reveal from './Reveal'

const highlights = [
  'A small, senior team — you work directly with the people building your pipelines.',
  'Tooling-agnostic: we fit your existing stack rather than forcing a rebuild.',
  'Fixed-scope engagements with clear timelines, not open-ended retainers.',
]

export default function About() {
  return (
    <section id="about" className="container-page py-20 sm:py-28">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <SectionHeading
            eyebrow="Why RoiLink"
            title="We link the data you already have to the outcomes you're chasing."
          />
          <p className="mt-6 text-paper-muted dark:text-ink-muted">
            Most teams don&rsquo;t have a data shortage — they have a wiring problem. Numbers sit
            in five different tools, nobody fully trusts the spreadsheet, and every report gets
            rebuilt from scratch. RoiLink exists to fix the wiring: one governed pipeline,
            dashboards people open without being told to, and a team that keeps it running.
          </p>
          <ul className="mt-8 space-y-4">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2
                  size={20}
                  className="mt-0.5 shrink-0 text-lead-600 dark:text-spring-400"
                />
                <span className="text-sm text-paper-text/90 dark:text-ink-text/90">{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150} className="order-1 lg:order-2">
          <DuotoneImage
            src="https://picsum.photos/seed/roilink-workspace/900/1100"
            alt="RoiLink team reviewing a live reporting dashboard together"
            className="aspect-[4/5] rounded-3xl"
          />
        </Reveal>
      </div>
    </section>
  )
}
