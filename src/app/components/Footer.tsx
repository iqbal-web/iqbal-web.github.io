import { profile } from '@/contents/profile'

export default function Footer() {
  return (
    <footer className="border-t border-line print:hidden">
      <div className="container flex flex-col items-center justify-between gap-3 py-8 font-mono text-xs text-muted md:flex-row">
        <p>
          <span className="text-accent-ink">&lt;!-- /wp:iqbal/portfolio --&gt;</span> © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          Built with Next.js, Tailwind CSS &amp; Framer Motion · press <kbd className="chip">Ctrl K</kbd>
        </p>
      </div>
    </footer>
  )
}
