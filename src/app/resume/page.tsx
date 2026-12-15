'use client'

import { badgeGroups, coreReleases, jobs, marketplace, products, profile, skills, type SkillGroup } from '@/contents/profile'

const summary = `Front-End Engineer with 6+ years building production UIs in React, TypeScript and JavaScript for products used on millions of sites. I redesigned the admin dashboards of ElementsKit, GutenKit and PopupKit, built reusable component libraries, multi-step flows and real-time webhook integrations, and contribute to WordPress Core and accessibility. I am looking to bring this to a SaaS, PaaS or fintech product team.`

const education = [
  { degree: 'B.Sc. in Computer Science & Engineering', school: 'Green University of Bangladesh', period: '2021 – 2025' },
  { degree: 'Diploma in Engineering', school: 'Chandpur Polytechnic Institute', period: '2016 – 2021' },
]

const skillOrder: SkillGroup[] = ['Frontend', 'Backend', 'Tooling & QA', 'WordPress']
const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

function H({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 mt-7 border-b-2 print:mb-1.5 print:mt-3.5 border-[#16161a] pb-1 text-xs font-bold uppercase tracking-[0.2em] text-[#16161a] first:mt-0">
      {children}
    </h2>
  )
}

export default function Resume() {
  const badgeCount = badgeGroups.reduce((n, g) => n + g.badges.length, 0)

  return (
    <div className="px-4 py-10 print:p-0">
      <div className="mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-3 print:hidden">
        <p className="font-mono text-sm text-muted">
          <span className="text-accent-ink">$</span> cat cv.md
        </p>
        <div className="flex gap-2">
          <button onClick={() => window.print()} className="btn-primary px-5! py-2! text-sm">
            Download PDF ↓
          </button>
        </div>
      </div>

      {/* A4 sheet: always light, like paper */}
      <article className="mx-auto max-w-[210mm] bg-white p-8 text-[13px] leading-relaxed text-[#2b2b31] print:text-[10.5px] print:leading-snug shadow-2xl ring-1 ring-black/5 sm:p-12 print:max-w-none print:p-0 print:shadow-none print:ring-0">
        <header className="flex flex-col gap-4 border-b border-[#e4dfd2] pb-6 print:flex-row print:items-end print:justify-between print:pb-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-4xl print:text-3xl font-bold tracking-tight text-[#16161a]">{profile.name}</h1>
            <p className="mt-1 text-base font-medium text-[#16161a]">{profile.headline}</p>
            <p className="mt-1 text-[#5d5c66]">
              {profile.location} · Open to {profile.openTo.join(', ')} roles
            </p>
          </div>
          <ul className="space-y-0.5 font-mono text-[11px] text-[#5d5c66] sm:text-right">
            {profile.email && (
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
            )}
            {profile.phone && <li>{profile.phone}</li>}
            <li>
              <a href={profile.links.github}>{strip(profile.links.github)}</a>
            </li>
            <li>
              <a href={profile.links.linkedin}>{strip(profile.links.linkedin)}</a>
            </li>
            <li>
              <a href={profile.links.wordpress}>{strip(profile.links.wordpress)}</a>
            </li>
          </ul>
        </header>

        <div className="mt-6 grid gap-8 print:mt-3 print:grid-cols-[1fr_170px] print:gap-6 sm:grid-cols-[1fr_200px]">
          <div>
            <H>Summary</H>
            <p>{summary}</p>

            <H>Experience</H>
            <div className="space-y-5 print:space-y-2.5">
              {jobs.map((j) => (
                <section key={j.company} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h3 className="text-[15px] font-bold text-[#16161a]">
                      {j.title} · {j.company}
                    </h3>
                    <span className="font-mono text-[11px] text-[#5d5c66]">{j.period}</span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 print:space-y-0.5 marker:text-[#c99a00]">
                    {j.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            <H>Selected products</H>
            <ul className="space-y-1.5 print:space-y-0.5">
              {products.map((p) => (
                <li key={p.title} className="break-inside-avoid">
                  <a href={p.href} className="font-bold text-[#16161a]">
                    {p.title}
                  </a>{' '}
                  <span className="text-[#5d5c66]">({p.stat})</span>: {p.tagline}.
                  {p.dashboard && ' Dashboard redesign.'}
                </li>
              ))}
              <li className="break-inside-avoid">
                <a href={marketplace.href} className="font-bold text-[#16161a]">
                  {marketplace.name}
                </a>{' '}
                <span className="text-[#5d5c66]">(WooCommerce Marketplace, my own)</span>: real-time webhook integration that
                sends store events as JSON to Zapier or any endpoint.
              </li>
              <li className="break-inside-avoid">
                <span className="font-bold text-[#16161a]">9 plugins &amp; 1 block theme</span> on WordPress.org as developer
                or contributor, including Quick Copy (1,000+ installs, 5.0 rating).
              </li>
            </ul>

            <H>Open source &amp; community</H>
            <ul className="list-disc space-y-1 pl-4 print:space-y-0.5 marker:text-[#c99a00]">
              <li>WordPress Core contributor, credited in releases {coreReleases.join(', ')}.</li>
              <li>Accessibility Contributor and Translation Editor (Bengali) on WordPress.org; {badgeCount} profile badges.</li>
              <li>Guest speaker, WordPress Campus Connect, Dhaka (2026). Volunteer, WordCamp Dhaka 2025.</li>
            </ul>
          </div>

          <aside>
            <H>Skills</H>
            <div className="space-y-3">
              {skillOrder.map((g) => (
                <div key={g}>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#16161a]">{g}</p>
                  <p className="text-[#5d5c66]">
                    {skills
                      .filter((s) => s.group === g)
                      .map((s) => s.name)
                      .join(' · ')}
                  </p>
                </div>
              ))}
            </div>

            <H>Strengths</H>
            <ul className="space-y-1 text-[#5d5c66]">
              <li>Dashboards &amp; admin UIs</li>
              <li>Component libraries</li>
              <li>Complex forms &amp; flows</li>
              <li>API &amp; webhook integrations</li>
              <li>Accessibility (WCAG)</li>
              <li>Agile delivery</li>
            </ul>

            <H>Education</H>
            <div className="space-y-2.5">
              {education.map((e) => (
                <div key={e.degree}>
                  <p className="font-bold leading-snug text-[#16161a]">{e.degree}</p>
                  <p className="text-[#5d5c66]">{e.school}</p>
                  <p className="font-mono text-[11px] text-[#5d5c66]">{e.period}</p>
                </div>
              ))}
            </div>

            <H>Languages</H>
            <p className="text-[#5d5c66]">Bengali (native) · English (professional)</p>
          </aside>
        </div>
      </article>
    </div>
  )
}
