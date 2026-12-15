'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { CheckIcon, ClipboardIcon, StarIcon } from '@heroicons/react/24/solid'
import { ArrowUpRightIcon } from '@heroicons/react/24/outline'
import { marketplace, plugins, profile, theme } from '@/contents/profile'
import { Block, SectionHeading, reveal } from './Block'

function CopyCommand({ slug, kind = 'plugin' }: { slug: string; kind?: 'plugin' | 'theme' }) {
  const [copied, setCopied] = useState(false)
  const cmd = `wp ${kind} install ${slug}`
  return (
    <button
      onClick={(e) => {
        e.preventDefault()
        navigator.clipboard?.writeText(cmd).then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 1500)
        })
      }}
      className="group/cmd flex w-full items-center justify-between gap-2 rounded-lg bg-bg px-3 py-2 text-left font-mono text-[11px] text-muted hover:text-fg"
      aria-label={`Copy command: ${cmd}`}
    >
      <span className="truncate">
        <span className="text-accent-ink">$</span> {cmd}
      </span>
      {copied ? (
        <CheckIcon className="h-3.5 w-3.5 shrink-0 text-accent-ink" />
      ) : (
        <ClipboardIcon className="h-3.5 w-3.5 shrink-0 opacity-50 group-hover/cmd:opacity-100" />
      )}
    </button>
  )
}

/** The plugin's own icon from WordPress.org, framed like on the plugin directory. */
function PluginIcon({ src, name, size = 48 }: { src: string; name: string; size?: number }) {
  return (
    <span
      className="relative shrink-0 overflow-hidden rounded-xl border border-line bg-surface-2"
      style={{ width: size, height: size }}
    >
      <Image src={src} alt={`${name} icon`} fill sizes={`${size}px`} className="object-cover" unoptimized />
    </span>
  )
}

function PluginCard({ p, i }: { p: (typeof plugins)[number]; i: number }) {
  return (
    <motion.article
      className="flex flex-col rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent"
      {...reveal}
      transition={{ duration: 0.4, delay: (i % 2) * 0.08 }}
    >
      <a href={`https://wordpress.org/plugins/${p.slug}/`} target="_blank" rel="noopener noreferrer" className="flex flex-1 gap-4">
        <PluginIcon src={p.icon} name={p.name} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-bold leading-tight hover:text-accent-ink">{p.name}</h3>
            {p.role === 'Contributor' && <span className="chip py-0.5!">contributor</span>}
          </div>
          <p className="text-xs text-muted">{p.full}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
        </div>
      </a>
      <div className="mt-4">
        <CopyCommand slug={p.slug} />
      </div>
    </motion.article>
  )
}

export default function Plugins() {
  const [featured, ...others] = plugins
  const own = others.filter((p) => p.role === 'Developer')
  const contributed = others.filter((p) => p.role === 'Contributor')

  return (
    <Block id="plugins" name="iqbal/plugins">
      <div className="container">
        <SectionHeading
          index="06"
          kicker="my own plugins"
          title={
            <>
              Side projects, <span className="text-accent-ink">shipped to WordPress.org.</span>
            </>
          }
          intro="Small tools that solve one problem well. Click a command to copy the WP-CLI install line."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Featured plugin */}
          <motion.a
            href={`https://wordpress.org/plugins/${featured.slug}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-accent p-8 text-on-accent sm:col-span-2 lg:col-span-1 lg:row-span-3"
            {...reveal}
          >
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border-[24px] border-black/10" aria-hidden />
            <div className="relative">
              <span className="relative block h-16 w-16 overflow-hidden rounded-2xl shadow-lg ring-4 ring-black/10">
                <Image src={featured.icon} alt={`${featured.name} icon`} fill sizes="64px" className="object-cover" unoptimized />
              </span>
              <p className="mt-6 font-mono text-xs font-bold uppercase tracking-widest opacity-70">Most installed</p>
              <h3 className="mt-2 text-4xl font-bold leading-tight">{featured.name}</h3>
              <p className="mt-1 text-lg opacity-80">{featured.full}</p>
              <p className="mt-6 text-lg leading-relaxed">{featured.text}</p>
            </div>
            <div className="mt-10 flex items-end justify-between">
              <div>
                <p className="text-5xl font-bold">{featured.installs}</p>
                <p className="font-mono text-xs opacity-70">active installations</p>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-black/10 px-3 py-1.5 font-mono text-sm font-bold">
                <StarIcon className="h-4 w-4" /> {featured.rating}
              </div>
            </div>
          </motion.a>

          {own.map((p, i) => (
            <PluginCard key={p.slug} p={p} i={i} />
          ))}
        </div>

        {/* WooCommerce Marketplace extension */}
        <motion.a
          href={marketplace.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-4 grid overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-accent md:grid-cols-[1fr_1.1fr]"
          {...reveal}
        >
          <div className="flex flex-col justify-center p-7 md:p-10">
            <div className="flex items-center gap-4">
              <PluginIcon src={marketplace.icon} name={marketplace.name} size={56} />
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#873eff] dark:text-[#b58cff]">
                  WooCommerce Marketplace
                </p>
                <h3 className="text-3xl font-bold">{marketplace.name}</h3>
              </div>
              <span className="ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-all group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                <ArrowUpRightIcon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2 text-muted">{marketplace.full}</p>
            <p className="mt-5 text-lg leading-relaxed">{marketplace.text}</p>
            <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {marketplace.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-muted">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#873eff]" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[555/416] bg-[#0b1230] md:aspect-auto md:min-h-[340px]">
            <Image
              src={marketplace.cover}
              alt="ZapBridge: WooCommerce webhooks made simple"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </motion.a>

        <p className="mb-4 mt-12 font-mono text-xs uppercase tracking-widest text-muted">Also contributed to, and a block theme</p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contributed.map((p, i) => (
            <PluginCard key={p.slug} p={p} i={i} />
          ))}
          <motion.article
            className="flex flex-col rounded-2xl border border-dashed border-accent/60 bg-surface p-5 sm:col-span-2 lg:col-span-1"
            {...reveal}
          >
            <a href={`https://wordpress.org/themes/${theme.slug}/`} target="_blank" rel="noopener noreferrer" className="flex flex-1 gap-4">
              <PluginIcon src={theme.icon} name={theme.name} />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-bold leading-tight hover:text-accent-ink">{theme.name}</h3>
                  <span className="chip py-0.5!">block theme</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{theme.text}</p>
              </div>
            </a>
            <div className="mt-4">
              <CopyCommand slug={theme.slug} kind="theme" />
            </div>
          </motion.article>
        </div>

        <p className="mt-8 text-center">
          <a href={`${profile.links.wordpress}#content-plugins`} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            All my work on WordPress.org →
          </a>
        </p>
      </div>
    </Block>
  )
}
