'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { jobs } from '@/contents/profile'
import { Block, SectionHeading, reveal } from './Block'

export default function Experience() {
  const [active, setActive] = useState(0)
  const job = jobs[active]

  return (
    <Block id="experience" name="iqbal/experience">
      <div className="container">
        <SectionHeading index="04" kicker="where I've worked" title="Six years of shipping front ends." />

        <motion.div className="grid gap-8 md:grid-cols-[240px_1fr]" {...reveal}>
          <div
            role="tablist"
            aria-label="Companies"
            className="relative flex overflow-x-auto border-b border-line md:flex-col md:overflow-visible md:border-b-0 md:border-l"
          >
            {jobs.map((j, i) => (
              <button
                key={j.company}
                role="tab"
                id={`job-tab-${i}`}
                aria-selected={active === i}
                aria-controls="job-panel"
                onClick={() => setActive(i)}
                className={`relative whitespace-nowrap px-5 py-3.5 text-left font-mono text-sm transition-colors ${
                  active === i ? 'text-accent-ink' : 'text-muted hover:bg-surface-2 hover:text-fg'
                }`}
              >
                {active === i && (
                  <motion.span
                    layoutId="job-indicator"
                    className="absolute bottom-0 left-0 h-0.5 w-full bg-accent md:-left-px md:top-0 md:h-full md:w-0.5"
                  />
                )}
                {j.company}
              </button>
            ))}
          </div>

          <div id="job-panel" role="tabpanel" aria-labelledby={`job-tab-${active}`} className="min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={job.company}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="text-2xl font-bold">
                  {job.title} <span className="text-accent-ink">@ {job.company}</span>
                </h3>
                <p className="mt-1 font-mono text-sm text-muted">
                  {job.period} · {job.type}
                </p>
                <ul className="mt-6 space-y-4">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-lg leading-relaxed text-muted">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-sm bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </Block>
  )
}
