'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaWordpress, FaXTwitter } from 'react-icons/fa6'
import { heroStats, profile, skills } from '@/contents/profile'

const socials = [
  { href: profile.links.github, label: 'GitHub', Icon: FaGithub },
  { href: profile.links.wordpress, label: 'WordPress.org', Icon: FaWordpress },
  { href: profile.links.linkedin, label: 'LinkedIn', Icon: FaLinkedin },
  { href: profile.links.x, label: 'X', Icon: FaXTwitter },
]

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden />
      <div className="container relative grid items-center gap-14 pb-16 pt-12 md:pt-20 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.p
            className="mb-6 font-mono text-sm text-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <span className="text-accent-ink">&lt;!-- wp:iqbal/hello --&gt;</span>
            <br />
            Hi, my name is {profile.name}.<span className="caret text-accent-ink">▍</span>
          </motion.p>

          <motion.h1
            className="text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            I build{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-on-accent">front ends</span>
              <motion.span
                aria-hidden
                className="absolute inset-x-[-0.12em] bottom-[0.06em] top-[0.12em] -z-0 origin-left rounded-md bg-accent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.7, duration: 0.5, ease: 'easeOut' }}
              />
            </span>{' '}
            that millions rely on.
          </motion.h1>

          <motion.p
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            {profile.headline}. For 6+ years I have built dashboards, component libraries and complex flows for
            products used on millions of sites. Now I want to bring that to a SaaS, PaaS or fintech product team.
          </motion.p>

          <motion.div
            className="mt-6 flex flex-wrap items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <span className="font-mono text-xs text-muted">open to →</span>
            {profile.openTo.map((o) => (
              <span key={o} className="rounded-full border border-accent/60 px-3 py-1 font-mono text-xs text-accent-ink">
                {o}
              </span>
            ))}
          </motion.div>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <Link href={profile.resume} className="btn-primary">
              View my CV <span aria-hidden>→</span>
            </Link>
            <Link href="/#fit" className="btn-ghost">
              Why hire me
            </Link>
            <div className="ml-1 flex items-center gap-1">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-full p-2.5 text-xl text-muted hover:bg-surface-2 hover:text-fg"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.dl
            className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {heroStats.map((s) => (
              <div key={s.value}>
                <dt className="text-3xl font-bold text-accent-ink md:text-4xl">{s.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-muted md:text-sm">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Lanyard ID card: swings gently, can be dragged and springs back */}
        <div className="relative mx-auto flex w-full max-w-[340px] flex-col items-center">
          <motion.div
            className="flex w-full flex-col items-center"
            style={{ transformOrigin: 'top center' }}
            initial={{ y: -200, opacity: 0 }}
            animate={reduce ? { y: 0, opacity: 1 } : { y: 0, opacity: 1, rotate: [0, 2.5, -2, 1.5, 0] }}
            transition={{
              y: { type: 'spring', stiffness: 80, damping: 12, delay: 0.3 },
              opacity: { delay: 0.3 },
              rotate: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.4 },
            }}
          >
            <div className="relative h-28 w-10 overflow-hidden bg-accent" aria-hidden>
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 font-mono text-[10px] font-bold text-on-accent [writing-mode:vertical-rl]">
                IQBAL · WP · IQBAL
              </div>
            </div>
            <div className="-mt-1 h-5 w-6 rounded-b-md border-2 border-t-0 border-muted/60" aria-hidden />
            <motion.div
              drag={!reduce}
              dragSnapToOrigin
              dragElastic={0.5}
              whileDrag={{ scale: 1.03, rotate: 4 }}
              className="-mt-1 w-full cursor-grab touch-none rounded-3xl border border-line bg-surface p-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)] active:cursor-grabbing"
            >
              <div className="mx-auto mb-3 h-2 w-14 rounded-full bg-bg" aria-hidden />
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-accent">
                <Image
                  src="/images/iqbal-portrait.webp"
                  alt="Iqbal Hossain smiling with arms crossed in front of a city-skyline mural"
                  fill
                  priority
                  sizes="340px"
                  className="pointer-events-none object-cover object-top"
                  draggable={false}
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur">
                  ● open to new roles
                </span>
              </div>
              <div className="px-2 pb-2 pt-4">
                <p className="text-xl font-bold">{profile.name}</p>
                <p className="text-sm text-muted">Front-End Engineer</p>
                <div className="mt-3 flex items-center justify-between border-t border-dashed border-line pt-3 font-mono text-[11px] text-muted">
                  <span>@iqbal1hossain</span>
                  <span className="rounded bg-accent px-1.5 py-0.5 font-bold text-on-accent">REACT · TS</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
          <p className="mt-4 font-mono text-xs text-muted">drag me ↕</p>
        </div>
      </div>

      {/* Skill marquee */}
      <div className="relative border-y border-line bg-surface py-4" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-mono text-sm text-muted">
          {[...skills, ...skills].map((s, i) => (
            <span key={i} className="flex items-center gap-10">
              {s.name}
              <span className="text-accent-ink">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
