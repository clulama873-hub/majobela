import type { Metadata } from "next"
import { MessageCircle } from "lucide-react"

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="18" cy="6" r=".8" fill="currentColor" stroke="none" /></svg>
}

export const metadata: Metadata = {
  title: "Contact — MAJOBELA",
  description: "Contact MAJOBELA on WhatsApp and follow our official social channels.",
}

function TikTokIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M19.6 7.2a6.8 6.8 0 0 1-4.2-1.5v8.1a6.4 6.4 0 1 1-5.6-6.3v3.4a3.1 3.1 0 1 0 2.2 3V2.4h3.4c.3 2.2 1.8 4 4.2 4.4v.4Z" /></svg>
}

export default function ContactPage() {
  return (
    <main className="mb-page mb-contact-page">
      <header className="mb-page-heading">
        <p className="mb-kicker"><span /> MAJOBELA / CONTACT</p>
        <h1>GET IN TOUCH</h1>
        <p>Have a question about our collection or need help with an order? We&apos;d love to hear from you.</p>
      </header>
      <div className="mb-contact-grid">
        <section className="mb-contact-card">
          <p className="mb-kicker"><span /> WHATSAPP</p>
          <h2>Talk to us.</h2>
          <a href="https://wa.me/27764582414" target="_blank" rel="noreferrer" className="mb-contact-link">
            <MessageCircle aria-hidden="true" />
            <span><strong>+27 76 458 2414</strong><small>Main contact</small></span>
            <span className="mb-contact-arrow" aria-hidden="true">↗</span>
          </a>
          <a href="https://wa.me/27844954568" target="_blank" rel="noreferrer" className="mb-contact-link">
            <MessageCircle aria-hidden="true" />
            <span><strong>+27 84 495 4568</strong><small>Alternative contact</small></span>
            <span className="mb-contact-arrow" aria-hidden="true">↗</span>
          </a>
        </section>
        <section className="mb-contact-card">
          <p className="mb-kicker"><span /> FOLLOW MAJOBELA</p>
          <h2>Stay connected.</h2>
          <a href="https://www.instagram.com/Majobela_official/" target="_blank" rel="noreferrer" className="mb-contact-link">
            <InstagramIcon />
            <span><strong>Instagram</strong><small>@Majobela_official</small></span>
            <span className="mb-contact-arrow" aria-hidden="true">↗</span>
          </a>
          <a href="https://www.tiktok.com/@majobela_1" target="_blank" rel="noreferrer" className="mb-contact-link">
            <TikTokIcon />
            <span><strong>TikTok</strong><small>@majobela_1</small></span>
            <span className="mb-contact-arrow" aria-hidden="true">↗</span>
          </a>
        </section>
      </div>
    </main>
  )
}
