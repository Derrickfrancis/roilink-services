import { BarChart3, ClipboardCheck, Database, LifeBuoy, ShieldCheck, Workflow } from 'lucide-react'
import { SectionHeading } from './ui'
import Reveal from './Reveal'

const services = [
  {
    icon: Workflow,
    title: 'Data integration & automation',
    description:
      'Connect CRMs, ERPs, spreadsheets and apps into one reliable pipeline, so nothing gets copied by hand again.',
  },
  {
    icon: BarChart3,
    title: 'Business intelligence & dashboards',
    description:
      'Custom dashboards built around the decisions your team makes every week — not generic templates.',
  },
  {
    icon: Database,
    title: 'Data infrastructure & migration',
    description:
      'Move off spreadsheets and ageing systems onto infrastructure that scales with you, with zero data loss.',
  },
  {
    icon: ClipboardCheck,
    title: 'Data quality & governance',
    description:
      'Clean, de-duplicated, well-modelled data, with clear ownership and an audit trail for every change.',
  },
  {
    icon: LifeBuoy,
    title: 'Managed data services',
    description:
      'An on-call data team that monitors pipelines, fixes breakages, and ships new reports without you hiring in-house.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & compliance',
    description:
      'Role-based access, encryption at rest and in transit, and audit-ready reporting built in from day one.',
  },
]

export default function Services() {
  return (
    <section id="services" className="container-page py-20 sm:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="What we do"
          title="Six ways we tighten the loop between data and decisions."
          description="Pick one service or the whole stack — every engagement starts with understanding what your team is actually trying to decide."
        />
      </Reveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={i * 60}>
            <div className="card group h-full rounded-2xl p-7 transition-colors hover:border-lead-400 dark:hover:border-spring-400">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-lead-50 text-lead-600 dark:bg-ink-border dark:text-spring-400">
                <service.icon size={20} />
              </div>
              <h3 className="mt-5 font-display text-lg font-medium text-paper-text dark:text-ink-text">
                {service.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-paper-muted dark:text-ink-muted">
                {service.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
