import { Eyebrow } from './ui'
import Reveal from './Reveal'

const stats = [
  { value: '120+', label: 'Data sources integrated' },
  { value: '38%', label: 'Avg. reduction in reporting time' },
  { value: '99.9%', label: 'Platform uptime' },
  { value: '24/7', label: 'Monitoring & support' },
]

export default function Stats() {
  return (
    <section id="impact" className="container-page py-20 sm:py-24">
      <Reveal className="text-center">
        <Eyebrow>Impact</Eyebrow>
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-6">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80} className="text-center">
            <p className="font-mono text-3xl font-medium text-lead-700 dark:text-spring-400 sm:text-4xl">
              {s.value}
            </p>
            <p className="mt-2 text-xs text-paper-muted dark:text-ink-muted sm:text-sm">
              {s.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
