'use client'

import { motion } from 'framer-motion'
import { fit, profile } from '@/contents/profile'
import { Block, SectionHeading, reveal } from './Block'

export default function Fit() {
  return (
    <Block id="fit" name="iqbal/why-me">
      <div className="container">
        <SectionHeading
          index="02"
          kicker="for product teams"
          title={
            <>
              WordPress was my training ground. <span className="text-accent-ink">Product front end is the job.</span>
            </>
          }
          intro="Plugins on millions of sites are products: they need dashboards, component systems, complex flows, integrations, accessibility and safe releases. Here is how that work carries over to SaaS, PaaS and fintech teams."
        />

        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {fit.map((f, i) => (
            <motion.article
              key={f.title}
              className="group flex flex-col bg-surface p-7 transition-colors hover:bg-surface-2"
              {...reveal}
              transition={{ duration: 0.45, delay: (i % 3) * 0.07 }}
            >
              <span className="font-mono text-xs text-muted">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-bold">{f.title}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted">{f.text}</p>
              <p className="mt-5 flex items-start gap-2 border-t border-dashed border-line pt-4 text-sm">
                <span className="mt-0.5 font-mono text-accent-ink" aria-hidden>
                  →
                </span>
                <span>
                  <span className="text-muted">Maps to: </span>
                  <span className="font-medium">{f.maps}</span>
                </span>
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="mt-6 flex flex-col gap-5 rounded-3xl bg-accent p-7 text-on-accent md:flex-row md:items-center md:justify-between md:p-8"
          {...reveal}
        >
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest opacity-70">Roles I&apos;m looking for</p>
            <p className="mt-2 text-xl font-bold md:text-2xl">{profile.targetRoles.join(' · ')}</p>
            <p className="mt-1 opacity-80">at {profile.openTo.join(', ')} companies</p>
          </div>
          <a href={profile.resume} className="btn shrink-0 bg-on-accent text-accent hover:-translate-y-0.5">
            View my CV →
          </a>
        </motion.div>
      </div>
    </Block>
  )
}
