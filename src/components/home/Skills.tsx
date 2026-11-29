'use client';

import { motion } from 'framer-motion';
import skills from '../../../content/data/skills.json';

interface SkillsProps {
  title?: string;
}

export default function Skills({ title = 'Skills' }: SkillsProps) {
  const proficiencyLevels = Array.from(new Set(skills.programming.map((skill) => skill.level)));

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
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-6">
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-primary mb-4">Programming &amp; software</h3>
          <dl className="space-y-4">
            {proficiencyLevels.map((level) => (
              <div key={level}>
                <dt className="text-sm font-medium text-neutral-500 mb-1">{level}</dt>
                <dd className="text-sm text-neutral-700 dark:text-neutral-600 leading-relaxed">
                  {skills.programming.filter((skill) => skill.level === level).map((skill) => skill.name).join(' · ')}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="min-w-0 border-t md:border-t-0 md:border-l border-neutral-200 dark:border-neutral-800 pt-5 md:pt-0 md:pl-6">
          <h3 className="text-base font-semibold text-primary mb-4">Modelling &amp; research methods</h3>
          <dl className="space-y-4">
            {skills.methods.map((group) => (
              <div key={group.title}>
                <dt className="text-sm font-medium text-primary mb-1">{group.title}</dt>
                <dd className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-600">{group.items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </motion.section>
  );
}
