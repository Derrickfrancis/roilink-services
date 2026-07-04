import { ArrowRight } from 'lucide-react'
import { Button } from './ui'
import Reveal from './Reveal'
import { getWhatsAppLink } from '../config/whatsapp'

export default function CTA() {
  return (
    <section id="contact" className="container-page pb-20 sm:pb-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-lead-900 px-8 py-16 text-center sm:px-16 sm:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20">
            <svg viewBox="0 0 400 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
              <circle cx="60" cy="40" r="3" fill="#3ED9A0" />
              <circle cx="200" cy="100" r="4" fill="#3ED9A0" />
              <circle cx="340" cy="60" r="3" fill="#3ED9A0" />
              <circle cx="120" cy="160" r="3" fill="#3ED9A0" />
              <circle cx="300" cy="150" r="3" fill="#3ED9A0" />
              <path
                d="M60,40 L200,100 L340,60 M200,100 L120,160 M200,100 L300,150"
                stroke="#3ED9A0"
                strokeWidth="1"
              />
            </svg>
          </div>

          <div className="relative">
            <h2 className="font-display text-3xl font-medium tracking-tight text-white sm:text-4xl">
              Ready to link your data to real ROI?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-lead-100/80">
              Start with a free 30-minute audit. We&rsquo;ll show you exactly where your data is
              leaking time and money.
            </p>
            <div className="mt-8 flex justify-center">
              <Button
                as="a"
                href={getWhatsAppLink("Hi RoiLink Services, I'd like to book my free audit.")}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="!bg-spring-400 !text-lead-950 hover:!bg-spring-500"
              >
                Book your free audit
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
