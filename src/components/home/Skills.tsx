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
      <h2 id="skills-heading" className="text-2xl font-serif font-bold text-primary mb-4">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-5 min-w-0">
          <h3 className="font-semibold text-primary mb-4">Programming &amp; software</h3>
          <ul className="space-y-3.5">
            {skills.programming.map((skill) => (
              <li key={skill.name}>
                <div className="flex items-baseline justify-between gap-2 text-sm mb-1.5">
                  <span className="font-medium text-primary">{skill.name}</span>
                  <span className="text-xs text-neutral-500">{skill.level}</span>
                </div>
                <div aria-hidden="true" className="h-1.5 w-full rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                  <div className="h-full rounded-full bg-accent" style={{ width: skill.level === 'Advanced' ? '100%' : '50%' }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-5 min-w-0">
          <h3 className="font-semibold text-primary mb-4">Modelling &amp; research methods</h3>
          <div className="space-y-4">
            {skills.methods.map((group) => (
              <div key={group.title}>
                <h4 className="text-sm font-medium text-primary mb-2">{group.title}</h4>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-md bg-neutral-100 dark:bg-neutral-800 px-2 py-1 text-xs leading-relaxed text-neutral-700 dark:text-neutral-500">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
