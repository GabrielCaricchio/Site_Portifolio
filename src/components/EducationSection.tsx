import { motion } from 'motion/react';
import type { PortfolioData } from '../shared/types';

interface EducationSectionProps {
  data: PortfolioData;
}

export function EducationSection({ data }: EducationSectionProps) {
  return (
    <section
      id="formacao"
      className="border-t border-[var(--border-hairline)] px-4 py-14 md:px-6 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-sm font-semibold text-[var(--accent-blood)]">
          {data.educationSection.kicker}
        </p>
        <h2 className="font-display mb-8 text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
          {data.educationSection.title}
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.education.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.2) }}
              className="flex flex-col rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6"
            >
              <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                <span className="font-semibold text-[var(--accent-blood)]">{edu.type}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{edu.period}</span>
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">{edu.title}</h3>
              <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                {edu.institution}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {edu.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
