import { motion } from 'motion/react';
import type { PortfolioData } from '../shared/types';

interface TestimonialsSectionProps {
  data: PortfolioData;
}

export function TestimonialsSection({ data }: TestimonialsSectionProps) {
  return (
    <section
      id="depoimentos"
      className="border-t border-[var(--border-hairline)] px-4 py-14 md:px-6 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-sm font-semibold text-[var(--accent-blood)]">
          {data.testimonialsSection.kicker}
        </p>
        <h2 className="font-display mb-8 text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
          {data.testimonialsSection.title}
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.testimonials.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.06, 0.2) }}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6"
            >
              <blockquote className="font-display text-xl leading-snug text-[var(--text-primary)]">
                “{item.quote}”
              </blockquote>
              <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
                <div className="text-sm font-bold text-[var(--text-primary)]">{item.author}</div>
                <div className="text-xs text-[var(--text-secondary)]">
                  {item.role} · {item.organization}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
