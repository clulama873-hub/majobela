import Link from "next/link"
import { ArrowUpRight, MessageCircle } from "lucide-react"

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r=".8" fill="currentColor" stroke="none" />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M19.6 7.2a6.8 6.8 0 0 1-4.2-1.5v8.1a6.4 6.4 0 1 1-5.6-6.3v3.4a3.1 3.1 0 1 0 2.2 3V2.4h3.4c.3 2.2 1.8 4 4.2 4.4v.4Z" />
    </svg>
  )
}

export function SiteFooter() {
  return (
    <footer className="mb-footer">
      <Link className="mb-footer-brand" href="/">MAJOBELA</Link>
      <p>CLOTHING &amp; ESSENTIALS</p>
      <Link className="mb-footer-top" href="/contact">Get in touch <ArrowUpRight aria-hidden="true" /></Link>
      <div className="mb-footer-contact-links">
        <a href="https://wa.me/27764582414" target="_blank" rel="noreferrer" aria-label="WhatsApp MAJOBELA at plus 27 76 458 2414">
          <MessageCircle aria-hidden="true" /> +27 76 458 2414
        </a>
        <a href="https://www.instagram.com/Majobela_official/" target="_blank" rel="noreferrer" aria-label="Instagram @Majobela_official">
          <InstagramIcon /> @Majobela_official
        </a>
        <a href="https://www.tiktok.com/@majobela_1" target="_blank" rel="noreferrer" aria-label="TikTok @majobela_1">
          <TikTokIcon /> @majobela_1
        </a>
      </div>
      <span className="mb-copyright">© MAJOBELA</span>
    </footer>
  )
}
