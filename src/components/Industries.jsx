import { Building2, Factory, HeartPulse, Landmark, ShoppingBag, Truck } from 'lucide-react'
import { DuotoneImage, SectionHeading } from './ui'
import Reveal from './Reveal'

const industries = [
  {
    icon: ShoppingBag,
    name: 'Retail & consumer goods',
    blurb: 'Inventory, POS and demand data in one view.',
    seed: 'roilink-retail',
  },
  {
    icon: Truck,
    name: 'Logistics & supply chain',
    blurb: 'Track shipments and stock without ten tabs open.',
    seed: 'roilink-logistics',
  },
  {
    icon: Landmark,
    name: 'Financial services',
    blurb: 'Reconciled, audit-ready reporting on schedule.',
    seed: 'roilink-finance',
  },
  {
    icon: HeartPulse,
    name: 'Healthcare',
    blurb: 'Operational data handled with the care compliance demands.',
    seed: 'roilink-health',
  },
  {
    icon: Factory,
    name: 'Manufacturing',
    blurb: 'Production, quality and supply signals, connected.',
    seed: 'roilink-manufacturing',
  },
  {
    icon: Building2,
    name: 'Real estate & property',
    blurb: 'Portfolio performance, updated in real time.',
    seed: 'roilink-realestate',
  },
]

export default function Industries() {
  return (
    <section id="industries" className="bg-paper-surface py-20 dark:bg-ink-surface sm:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading eyebrow="Industries" title="Built for teams that run on operational data." />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.name} delay={i * 60}>
              <div className="group relative overflow-hidden rounded-2xl">
                <DuotoneImage
                  src={`https://picsum.photos/seed/${ind.seed}/640/480`}
                  className="aspect-[4/3] transition-transform duration-500 group-hover:scale-[1.03]"
                  imgClassName="transition-transform duration-500"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <ind.icon size={20} className="text-spring-400" />
                  <h3 className="mt-3 font-display text-lg font-medium text-white">{ind.name}</h3>
                  <p className="mt-1 text-sm text-white/75">{ind.blurb}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
