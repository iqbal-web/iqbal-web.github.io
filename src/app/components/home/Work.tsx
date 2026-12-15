'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRightIcon } from '@heroicons/react/24/outline'
import { products } from '@/contents/profile'
import { Block, SectionHeading } from './Block'

export default function Work() {
  return (
    <Block id="work" name="iqbal/work" className="bg-surface-2/40">
      <div className="container">
        <SectionHeading
          index="05"
          kicker="products I build at work"
          title="Products used by millions."
          intro="At Roxnor I build the front end of a product family with millions of users: editors, dashboards, component libraries and store flows. I am on the core teams, and I redesigned several of the dashboards."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {products.map((p, i) => {
            // first card is wide; the last one too when it would otherwise sit alone in its row
            const wide = i === 0 || (i === products.length - 1 && (products.length - 1) % 2 === 1)
            return (
            <motion.a
              key={p.title}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-accent ${
                wide ? (i === 0 ? 'md:col-span-2 md:flex-row' : 'md:col-span-2 md:flex-row-reverse') : ''
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
            >
              <div className={`relative aspect-[1544/500] overflow-hidden bg-surface-2 ${wide ? 'md:aspect-auto md:w-3/5' : ''}`}>
                <Image
                  src={p.image}
                  alt={`${p.title} banner`}
                  fill
                  sizes={wide ? '(min-width: 768px) 60vw, 100vw' : '(min-width: 768px) 50vw, 100vw'}
                  className="object-cover object-left transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className={`flex flex-1 flex-col p-6 md:p-8 ${wide ? 'md:justify-center' : ''}`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-muted">{p.tagline}</p>
                    <h3 className="mt-1 text-2xl font-bold md:text-3xl">{p.title}</h3>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-all group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-4 leading-relaxed text-muted">{p.text}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex w-fit rounded-full bg-accent px-3 py-1 font-mono text-xs font-bold text-on-accent">
                    {p.stat}
                  </span>
                  {p.dashboard && (
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/60 px-3 py-1 font-mono text-xs text-accent-ink">
                      ✦ dashboard redesigned by me
                    </span>
                  )}
                </div>
              </div>
            </motion.a>
            )
          })}
        </div>
      </div>
    </Block>
  )
}
