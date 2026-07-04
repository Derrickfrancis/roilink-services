import { Quote } from "lucide-react";
import { SectionHeading } from "./ui";
import Reveal from "./Reveal";

const testimonials = [
  {
    quote:
      "Reporting that used to take our team two days now takes twenty minutes. We finally trust the number on the dashboard.",
    name: "Amara Nwosu",
    role: "Operations Director, Meridian Foods Group",
    seed: "amara-nwosu",
  },
  {
    quote:
      "RoiLink connected systems we had been trying to link for three years ourselves. The visibility alone paid for the project.",
    name: "David Ferreira",
    role: "Finance Lead, Northbridge Logistics",
    seed: "david-ferreira",
  },
  {
    quote:
      "It is the first dashboard our regional managers open every morning without being told to.",
    name: "Priya Sharma",
    role: "Head of Growth, Clearwater Retail Co.",
    seed: "priya-sharma",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="container-page py-20 sm:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="From the field"
          title="Teams that stopped fighting their own data."
          align="center"
        />
      </Reveal>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 80}>
            <figure className="card flex h-full flex-col rounded-2xl p-7">
              <Quote
                size={22}
                className="text-lead-300 dark:text-spring-400/50"
              />
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-paper-text/90 dark:text-ink-text/90">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <img
                  src={`https://api.dicebear.com/10.x/notionists/svg?seed=&backgroundColor=transparent`}
                  alt=""
                  className="h-10 w-10 rounded-full bg-lead-50 dark:bg-ink-border"
                  loading="lazy"
                />
                <div>
                  <p className="text-sm font-medium text-paper-text dark:text-ink-text">
                    {t.name}
                  </p>
                  <p className="text-xs text-paper-muted dark:text-ink-muted">
                    {t.role}
                  </p>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
