'use client';

import { motion } from 'framer-motion';
import skills from '../../../content/data/skills.json';

interface SkillsProps {
  title?: string;
}

export default function Skills({ title = 'Skills' }: SkillsProps) {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      aria-labelledby="skills-heading"
      className="scroll-mt-24"
    >
      <h2 id="skills-heading" className="text-2xl font-serif font-bold text-primary mb-5">{title}</h2>
      <div className="space-y-5">
        <div>
          <h3 className="text-base font-semibold text-primary mb-3">Programming</h3>
          <ul className="mx-auto flex w-fit max-w-full flex-wrap items-start justify-center gap-x-1 gap-y-3">
            {skills.programming.map((skill) => {
              const level = Math.max(0, Math.min(100, skill.level));
              return (
                <li key={skill.name} className="flex w-14 shrink-0 flex-col items-center gap-1.5">
                  <svg viewBox="0 0 64 64" className="w-8 h-8 sm:w-9 sm:h-9" role="img" aria-label={skill.name + ': ' + level + '%'}>
                    <circle cx="32" cy="32" r="26" fill="none" strokeWidth="5" className="stroke-neutral-200 dark:stroke-neutral-800" />
                    <circle cx="32" cy="32" r="26" fill="none" strokeWidth="5" pathLength="100" strokeDasharray={level + ' ' + (100 - level)} transform="rotate(-90 32 32)" stroke="#D4AF37" />
                  </svg>
                  <span className="text-xs sm:text-sm font-medium text-primary">{skill.name}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="border-t border-neutral-200 dark:border-neutral-800 pt-4">
          <h3 className="text-base font-semibold text-primary mb-2">Modeling Methods</h3>
          <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-600">{skills.methods.join(' · ')}</p>
        </div>
      </div>
    </motion.section>
  );
}
