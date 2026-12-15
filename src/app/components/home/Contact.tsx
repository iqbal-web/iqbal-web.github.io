'use client'

import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaWordpress, FaXTwitter } from 'react-icons/fa6'
import { profile } from '@/contents/profile'
import { Block, reveal } from './Block'

const links = [
  { href: profile.links.linkedin, label: 'LinkedIn', Icon: FaLinkedin },
  { href: profile.links.github, label: 'GitHub', Icon: FaGithub },
  { href: profile.links.wordpress, label: 'WordPress.org', Icon: FaWordpress },
  { href: profile.links.x, label: 'X / Twitter', Icon: FaXTwitter },
]

export default function Contact() {
  return (
    <Block id="contact" name="iqbal/contact">
      <div className="container">
        <motion.div
          className="relative overflow-hidden rounded-[2rem] bg-accent px-6 py-16 text-center text-on-accent md:px-16 md:py-24"
          {...reveal}
        >
          <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#000_1.5px,transparent_1.5px)] [background-size:22px_22px]" aria-hidden />
          <p className="relative font-mono text-sm font-bold">08 / what&apos;s next?</p>
          <h2 className="relative mx-auto mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Let&apos;s build your product&apos;s front end.
          </h2>
          <p className="relative mx-auto mt-6 max-w-xl text-lg opacity-80">
            I am open to front-end roles at SaaS, PaaS and fintech companies. If your team builds products people rely
            on, I would like to hear from you.
          </p>
          <div className="relative mt-10 flex flex-wrap justify-center gap-3">
            {profile.email && (
              <a href={`mailto:${profile.email}`} className="btn bg-on-accent text-accent hover:-translate-y-0.5">
                Say hello ✉
              </a>
            )}
            {links.map(({ href, label, Icon }, i) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn hover:-translate-y-0.5 ${
                  i === 0 && !profile.email ? 'bg-on-accent text-accent' : 'border border-on-accent/25 hover:bg-black/10'
                }`}
              >
                <Icon /> {label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </Block>
  )
}
