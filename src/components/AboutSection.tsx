import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import type { PortfolioData } from '../shared/types';

interface AboutSectionProps {
  data: PortfolioData;
}

export function AboutSection({ data }: AboutSectionProps) {
  return (
    <section
      id="sobre"
      className="border-t border-[var(--border-hairline)] px-4 py-14 md:px-6 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-5">
            <p className="mb-2 text-sm font-semibold text-[var(--accent-blood)]">
              {data.about.kicker}
            </p>
            <h2 className="font-display mb-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
              {data.about.title}
            </h2>
            <p className="text-sm font-medium text-[var(--text-secondary)]">
              Áreas de atuação: {data.about.targetAreas}
            </p>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <p className="text-lg font-medium leading-relaxed text-[var(--text-primary)]">
              {data.about.lead}
            </p>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              {data.about.body}
            </p>

            {data.about.highlights.length > 0 && (
              <ul className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                {data.about.highlights.map((item, idx) => (
                  <li
                    key={`${idx}-${item}`}
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-4 text-sm text-[var(--text-primary)]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-blood)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
