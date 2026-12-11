import { motion } from 'motion/react';
import type { PortfolioData } from '../shared/types';

interface SkillsSectionProps {
  data: PortfolioData;
}

export function SkillsSection({ data }: SkillsSectionProps) {
  return (
    <section
      id="habilidades"
      className="border-t border-[var(--border-hairline)] px-4 py-14 md:px-6 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <p className="mb-2 text-sm font-semibold text-[var(--accent-blood)]">
            {data.skillsSection.kicker}
          </p>
          <h2 className="font-display mb-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
            {data.skillsSection.title}
          </h2>
          <p className="mb-8 max-w-2xl text-base text-[var(--text-secondary)]">
            {data.skillsSection.subtitle}
          </p>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="mb-3 text-sm font-semibold text-[var(--text-primary)]">
                Hard Skills &amp; Ferramentas
              </h3>
              <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)]">
                {data.hardSkills.map((skill, idx) => (
                  <div
                    key={skill.id}
                    className={`flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 ${
                      idx < data.hardSkills.length - 1
                        ? 'border-b border-[var(--border-hairline)]'
                        : ''
                    }`}
                  >
                    <span className="text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                      {skill.name}
                    </span>
                    <span className="text-xs text-[var(--text-secondary)] sm:text-sm">
                      {skill.category} · {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <h3 className="mb-3 text-sm font-semibold text-[var(--text-primary)]">
                Soft Skills &amp; Perfil de Equipe
              </h3>
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {data.softSkills.map((soft, idx) => (
                  <li
                    key={`${idx}-${soft}`}
                    className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-3 text-sm font-medium text-[var(--text-primary)]"
                  >
                    <span>{soft}</span>
                    <span
                      className="font-mono-tabular text-xs text-[var(--accent-blood)]"
                      aria-hidden="true"
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
