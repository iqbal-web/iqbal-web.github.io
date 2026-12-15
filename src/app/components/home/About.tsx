'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { profile } from '@/contents/profile'
import { Block, SectionHeading, reveal } from './Block'

const offScreen = ['🚴 Biking', '🧭 Travel', '📷 Photography', '🌐 Translating WordPress to Bangla']

export default function About() {
  return (
    <Block id="about" name="iqbal/about">
      <div className="container grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading index="01" kicker="about me" title="A front-end engineer who learned to ship at scale." />
          <motion.div className="space-y-5 text-lg leading-relaxed text-muted" {...reveal}>
            <p>
              I started with WordPress in 2020, built my first full site on WordPress 5.8 in 2021, and have worked on
              WordPress products full-time since 2022. Today I am a <strong className="text-fg">{profile.role}</strong>{' '}
              at <strong className="text-fg">{profile.company}</strong>, where I am on the core team of{' '}
              <strong className="text-fg">ElementsKit</strong>, <strong className="text-fg">ShopEngine</strong> and{' '}
              <strong className="text-fg">GutenKit</strong>, and I work on <strong className="text-fg">PopupKit</strong> and{' '}
              <strong className="text-fg">MetForm</strong>. I also gave the ElementsKit, GutenKit and PopupKit dashboards a modern UI.
            </p>
            <p>
              Outside my job I ship my own plugins on WordPress.org and the WooCommerce Marketplace, translate WordPress into Bangla as a Translation
              Editor, and contribute to WordPress Core. I volunteered at WordCamp Dhaka 2025 and spoke at WordPress
              Campus Connect in 2026.
            </p>
            <p>
              The WordPress market is changing, and my strengths were never only WordPress: React, TypeScript, clean
              component design and shipping safely to real users. I am now looking for a front-end role on a{' '}
              <strong className="text-fg">SaaS, PaaS or fintech</strong> product, where that matters every day.
            </p>
          </motion.div>

          <motion.blockquote
            className="mt-10 border-l-4 border-accent pl-5 text-2xl font-semibold leading-snug"
            {...reveal}
          >
            “{profile.motto}”
          </motion.blockquote>

          <motion.div className="mt-10" {...reveal}>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">Away from the keyboard</p>
            <div className="flex flex-wrap gap-2">
              {offScreen.map((t) => (
                <span key={t} className="rounded-full border border-line bg-surface px-4 py-2 text-sm">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Overlapping photo stack */}
        <div className="relative mx-auto h-[520px] w-full max-w-md lg:mt-24">
          <motion.figure
            className="absolute left-0 top-0 w-[68%] overflow-hidden rounded-3xl border border-line bg-surface p-2 shadow-xl"
            initial={{ opacity: 0, rotate: -8, y: 40 }}
            whileInView={{ opacity: 1, rotate: -4, y: 0 }}
            whileHover={{ rotate: 0, scale: 1.03, zIndex: 20 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 120, damping: 16 }}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image src="/images/iqbal-speaking.webp" alt="Iqbal giving a product talk with a microphone" fill sizes="300px" className="object-cover" />
            </div>
            <figcaption className="px-2 pb-1 pt-2 font-mono text-xs text-muted">on stage · product talk</figcaption>
          </motion.figure>
          <motion.figure
            className="absolute bottom-0 right-0 z-10 w-[58%] overflow-hidden rounded-3xl border border-line bg-surface p-2 shadow-xl"
            initial={{ opacity: 0, rotate: 10, y: 40 }}
            whileInView={{ opacity: 1, rotate: 5, y: 0 }}
            whileHover={{ rotate: 0, scale: 1.03, zIndex: 20 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.15 }}
          >
            <div className="relative aspect-[2/3] overflow-hidden rounded-2xl">
              <Image src="/images/iqbal-wordcamp-yellow.webp" alt="Iqbal in a yellow WordCamp t-shirt and badge" fill sizes="260px" className="object-cover" />
            </div>
            <figcaption className="px-2 pb-1 pt-2 font-mono text-xs text-muted">at WordCamp</figcaption>
          </motion.figure>
          <div className="absolute -right-2 top-10 grid h-24 w-24 rotate-12 place-items-center rounded-full bg-accent text-center font-mono text-[11px] font-bold leading-tight text-on-accent shadow-lg">
            since
            <br />
            <span className="text-2xl">2020</span>
          </div>
        </div>
      </div>
    </Block>
  )
}
