'use client'

import { motion } from 'framer-motion'

/**
 * Section wrapper styled like a block in the WordPress editor:
 * hovering shows a dashed outline and the block name in a small toolbar.
 */
export function Block({
  id,
  name,
  className = '',
  children,
}: {
  id?: string
  name: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className={`wp-block py-20 md:py-28 ${className}`}>
      <span
        aria-hidden
        className="block-label pointer-events-none absolute left-4 top-0 z-10 hidden items-center gap-1.5 rounded-md border border-line bg-surface px-2 py-1 font-mono text-[11px] text-muted shadow-sm md:inline-flex"
      >
        <span className="h-2 w-2 rounded-sm bg-accent" />
        {name}
      </span>
      {children}
    </section>
  )
}

export function SectionHeading({
  index,
  kicker,
  title,
  intro,
}: {
  index: string
  kicker: string
  title: React.ReactNode
  intro?: React.ReactNode
}) {
  return (
    <motion.header
      className="mb-12 max-w-3xl md:mb-16"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
    >
      <p className="section-kicker mb-3">
        <span className="text-muted">{index} /</span> {kicker}
      </p>
      <h2 className="section-title">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
    </motion.header>
  )
}

export const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 },
}
