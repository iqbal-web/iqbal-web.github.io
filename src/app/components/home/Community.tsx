'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { badgeGroups, coreReleases, teams, timeline } from '@/contents/profile'
import '../../dashicons.css'
import '../../wp-badges.css'
import { Block, SectionHeading, reveal } from './Block'

export default function Community() {
  return (
    <Block id="community" name="iqbal/community" className="bg-surface-2/40">
      <div className="container">
        <SectionHeading
          index="07"
          kicker="giving back"
          title="WordPress gave me a career. I give back to it."
          intro="Core code, translations, photos, patterns, mentoring and WordCamps."
        />

        <div className="grid gap-4 lg:grid-cols-3">
          {/* Core releases */}
          <motion.div className="rounded-3xl border border-line bg-surface p-7 lg:col-span-2" {...reveal}>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">WordPress Core contributor</p>
            <div className="mt-5 flex flex-wrap items-end gap-3">
              {coreReleases.map((v, i) => (
                <motion.span
                  key={v}
                  className="rounded-2xl bg-accent px-4 py-3 text-4xl font-bold text-on-accent md:px-5 md:text-6xl"
                  initial={{ opacity: 0, y: 20, rotate: -4 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.12, type: 'spring', stiffness: 200 }}
                >
                  {v}
                </motion.span>
              ))}
            </div>
            <p className="mt-5 text-muted">My name is in the credits of four WordPress releases, from 6.9 to 7.2.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="mr-1 self-center font-mono text-xs text-muted">teams:</span>
              {teams.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Photos */}
          <div className="grid gap-4 sm:grid-cols-2 lg:row-span-2 lg:grid-cols-1 lg:grid-rows-2">
          <motion.figure className="relative min-h-[300px] overflow-hidden rounded-3xl border border-line" {...reveal}>
            <Image
              src="/images/iqbal-speaker-award.webp"
              alt="Token of appreciation presented to Iqbal Hossain, Guest Speaker, WordPress Campus Connect"
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-[50%_45%]"
            />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-black/65 px-3 py-2 font-mono text-xs text-white backdrop-blur">
              Guest speaker, WordPress Campus Connect 2026
            </figcaption>
          </motion.figure>
          <motion.figure className="relative min-h-[300px] overflow-hidden rounded-3xl border border-line" {...reveal}>
            <Image
              src="/images/iqbal-wordcamp.webp"
              alt="Iqbal working on a laptop among other contributors at a WordCamp Contributor Day"
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-black/65 px-3 py-2 font-mono text-xs text-white backdrop-blur">
              Contributor Day, WordCamp Dhaka 2025
            </figcaption>
          </motion.figure>
          </div>

          {/* Timeline */}
          <motion.div className="rounded-3xl border border-line bg-surface p-7 lg:col-span-2" {...reveal}>
            <p className="mb-6 font-mono text-xs uppercase tracking-widest text-muted">My WordPress story</p>
            <ol className="relative space-y-6 border-l border-line pl-6">
              {timeline.map((t) => (
                <li key={t.year} className="relative">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-sm bg-accent ring-4 ring-surface" />
                  <span className="font-mono text-sm font-bold text-accent-ink">{t.year}</span>
                  <p className="mt-0.5 text-muted">{t.text}</p>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* Badges, styled like profiles.wordpress.org */}
          <motion.div className="rounded-3xl border border-line bg-surface p-7 lg:col-span-3" {...reveal}>
            <div className="mb-2 flex items-baseline justify-between">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">WordPress.org badges</p>
              <a
                href="https://profiles.wordpress.org/iqbal1hossain/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-muted hover:text-accent-ink"
              >
                {badgeGroups.reduce((n, g) => n + g.badges.length, 0)} badges ↗
              </a>
            </div>
            <div className="divide-y divide-line">
              {badgeGroups.map((g) => (
                <div key={g.name} className="grid gap-3 py-5 md:grid-cols-[150px_1fr] md:gap-6">
                  <div>
                    <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest">
                      <span className="h-2 w-2 rounded-sm" style={{ background: g.color }} />
                      {g.name}
                    </p>
                    <p className="mt-1 font-mono text-xs text-muted">
                      {g.badges.length} {g.badges.length === 1 ? 'badge' : 'badges'}
                    </p>
                  </div>
                  <ul className="flex flex-wrap gap-2.5">
                    {g.badges.map((b) => (
                      <li
                        key={b.name}
                        className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border bg-surface py-[5px] pl-[5px] pr-1.5 text-sm transition-transform hover:-translate-y-0.5 hover:bg-surface-2"
                        style={{ borderColor: b.color, ['--badge-color' as string]: b.color }}
                        title={`${b.name}${b.year ? ` · '${b.year}` : ''}`}
                      >
                        <span
                          aria-hidden
                          className={`grid h-6 w-6 shrink-0 place-items-center overflow-hidden rounded-full border-[1.5px] bg-white ${
                            b.icon.startsWith('mask-') ? `wp-badge-mask wp-badge-${b.icon}` : ''
                          }`}
                          style={{ borderColor: b.color, color: b.color }}
                        >
                          {b.icon.startsWith('dashicons-') && (
                            <span className={`dashicons ${b.icon} h-3.5! w-3.5! text-[14px]! leading-none!`} />
                          )}
                        </span>
                        <span className="px-1">{b.name}</span>
                        {b.year && (
                          <span className="border-l border-line pl-2.5 pr-1.5 font-mono text-[11px] text-muted">
                            &apos;{b.year}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Block>
  )
}
