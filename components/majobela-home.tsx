"use client"

import { useEffect, useState } from "react"
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ShoppingBag } from "lucide-react"

const products = [
  {
    id: "white",
    color: "White",
    front: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-10-20%20at%2002.46.09%20%281%29-2tjOLqQvzxuB4OR6GgvzMz9CGa3R4b.jpeg",
    back: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-10-20%20at%2002.46.09-uUTBB2CRgjxaGqTJFmbXEBmKe5AN3K.jpeg",
    frontAlt: "Front of the white Majobela tee with a small chest logo",
    backAlt: "Back of the white Majobela tee with the Small Boys Can't Relate graphic",
  },
  {
    id: "black",
    color: "Black",
    front: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-10-20%20at%2002.46.08%20%281%29-pKOEoJJY1GjgXcTqa6EgcPCNTOejWF.jpeg",
    back: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-10-20%20at%2002.46.08-RxvmgzRQbVuNWlkedM1IMTCmr6oib1.jpeg",
    frontAlt: "Front of the black Majobela tee with a white chest logo",
    backAlt: "Back of the black Majobela tee with the Small Boys Can't Relate graphic",
  },
]

export function MajobelaHome() {
  const [activeProduct, setActiveProduct] = useState(0)
  const [showBack, setShowBack] = useState(false)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const product = products[activeProduct]
  const currentImage = showBack ? product.back : product.front
  const currentAlt = showBack ? product.backAlt : product.frontAlt

  const changeProduct = (direction: number) => {
    setActiveProduct((current) => (current + direction + products.length) % products.length)
    setShowBack(false)
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") changeProduct(-1)
      if (event.key === "ArrowRight") changeProduct(1)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <main>
      <div className="announcement-bar">
        <span>MAJOBELA — CLOTHING &amp; ESSENTIALS</span>
        <span className="announcement-note">Style that speaks without saying a word.</span>
      </div>

      <header className="site-header" id="home">
        <a className="brand-mark" href="#home" aria-label="Majobela home">MAJOBELA<span>®</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a className="nav-active" href="#home">Home</a>
          <a href="#collection">Collection</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="bag-link" href="#collection" aria-label="Explore the collection">
          <ShoppingBag aria-hidden="true" strokeWidth={1.5} />
          <span>0</span>
        </a>
      </header>

      <section
        className={`hero-section ${product.id === "black" ? "hero-black" : ""}`}
        aria-label="Featured Majobela tee"
        onTouchStart={(event) => setTouchStart(event.touches[0]?.clientX ?? null)}
        onTouchEnd={(event) => {
          if (touchStart === null) return
          const touchEndX = event.changedTouches[0]?.clientX
          if (touchEndX !== undefined) {
            const distance = touchEndX - touchStart
            if (distance > 48) changeProduct(-1)
            if (distance < -48) changeProduct(1)
          }
          setTouchStart(null)
        }}
      >
        <div className="hero-backdrop-word" aria-hidden="true">MAJOBELA</div>
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> NEW SEASON · 01</p>
          <h1>Wear<br />your own<br /><em>story.</em></h1>
          <p className="hero-description">Style that speaks without saying a word.</p>
          <a className="shop-button" href="#collection">Shop collection <ArrowUpRight aria-hidden="true" /></a>
          <div className="hero-index"><span>{String(activeProduct + 1).padStart(2, "0")}</span><i /><span>{String(products.length).padStart(2, "0")}</span></div>
        </div>

        <div className="hero-product-wrap">
          <div className="hero-product-image" key={`${product.id}-${showBack ? "back" : "front"}`}>
            <img src={currentImage} alt={currentAlt} fetchPriority="high" />
          </div>
          <div className="product-shadow" aria-hidden="true" />
          <div className="hero-product-label">
            <span>THE SIGNATURE TEE</span>
            <span>{product.color.toUpperCase()} · {showBack ? "BACK" : "FRONT"}</span>
          </div>
          <div className="hero-controls" aria-label="Featured tee controls">
            <button type="button" className="round-control" aria-label="Previous colorway" onClick={() => changeProduct(-1)}><ArrowLeft aria-hidden="true" /></button>
            <button type="button" className={`view-toggle ${showBack ? "is-back" : ""}`} aria-pressed={showBack} onClick={() => setShowBack((back) => !back)}>
              <span>{showBack ? "View front" : "View back"}</span><ArrowUpRight aria-hidden="true" />
            </button>
            <button type="button" className="round-control" aria-label="Next colorway" onClick={() => changeProduct(1)}><ArrowRight aria-hidden="true" /></button>
          </div>
          <p className="hero-swipe-hint">SWIPE TO EXPLORE <span>↔</span></p>
        </div>

        <div className="hero-side-note"><span>EST. IN EXPRESSION</span><span>{String(activeProduct + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}</span></div>
        <a href="#collection" className="scroll-cue"><ArrowDown aria-hidden="true" /> SCROLL TO DISCOVER</a>
      </section>

      <section className="collection-section" id="collection">
        <div className="section-heading">
          <div>
            <p className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> THE FIRST DROP</p>
            <h2>Made to <em>be seen.</em></h2>
          </div>
          <p className="section-intro">One signature tee.<br />Two ways to wear it.</p>
        </div>
        <div className="product-grid">
          {products.map((item, index) => {
            const isBack = activeProduct === index && showBack
            return (
              <article className="product-card" key={item.id}>
                <div className={`product-image-frame ${item.id}-frame`}>
                  <img src={isBack ? item.back : item.front} alt={isBack ? item.backAlt : item.frontAlt} loading="lazy" />
                  <span className="product-number">0{index + 1}</span>
                  <button
                    className="image-view-button"
                    type="button"
                    aria-pressed={isBack}
                    aria-label={`Show ${item.color.toLowerCase()} tee ${isBack ? "front" : "back"}`}
                    onClick={() => {
                      setActiveProduct(index)
                      setShowBack((back) => activeProduct === index ? !back : true)
                    }}
                  >
                    {isBack ? "FRONT VIEW" : "BACK VIEW"}<ArrowUpRight aria-hidden="true" />
                  </button>
                </div>
                <div className="product-details">
                  <div><h3>MAJOBELA SIGNATURE TEE</h3><p>{item.color} · Front &amp; back print</p></div>
                  <button className="product-view-link" type="button" onClick={() => {
                    setActiveProduct(index)
                    setShowBack(false)
                    document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })
                  }}>View product <ArrowUpRight aria-hidden="true" /></button>
                </div>
              </article>
            )
          })}
        </div>
        <p className="collection-footnote">A closer look at the front and back of each colorway.</p>
      </section>

      <section className="about-section" id="about">
        <div className="about-topline"><span>MAJOBELA / OUR POINT OF VIEW</span><span>01—02</span></div>
        <div className="about-content">
          <p className="eyebrow"><span className="eyebrow-line" /> A WAY OF SHOWING UP</p>
          <h2>Style.<br />Identity.<br /><em>Every day.</em></h2>
          <div className="about-aside">
            <span className="about-star" aria-hidden="true">✳</span>
            <p>MAJOBELA is a clothing brand focused on style, identity and everyday expression.</p>
            <a href="#collection">Discover the collection <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
        <div className="about-bottomline"><span>SMALL BOYS CAN&apos;T RELATE</span><span>STYLE THAT SPEAKS WITHOUT SAYING A WORD.</span></div>
      </section>

      <footer className="site-footer" id="contact">
        <a className="footer-brand" href="#home">MAJOBELA</a>
        <p>CLOTHING &amp; ESSENTIALS</p>
        <a href="#home" className="back-to-top">BACK TO TOP <ArrowUpRight aria-hidden="true" /></a>
        <span className="footer-note">Contact details coming soon.</span>
        <span className="copyright">© MAJOBELA</span>
      </footer>
    </main>
  )
}
