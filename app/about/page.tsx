import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "About — MAJOBELA",
  description: "Discover the MAJOBELA point of view and original collection.",
}
import { ArrowUpRight } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="mb-page mb-about-page">
      <section className="mb-about-page-hero">
        <div className="mb-about-page-label"><span>MAJOBELA</span><span>ABOUT THE BRAND</span></div>
        <div className="mb-about-page-content">
          <p className="mb-kicker"><span /> A POINT OF VIEW</p>
          <h1>Style that<br />speaks <em>first.</em></h1>
          <div className="mb-about-page-copy">
            <p>MAJOBELA is clothing. Individual style, made visible.</p>
            <p>The original collection is built around the OG tee, in white and black, with a point of view that speaks for itself.</p>
            <Link href="/collection">Explore the collection <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>
        <p className="mb-about-page-footer">ORIGINAL COLLECTION <span>01 — 02</span></p>
      </section>
    </main>
  )
}
