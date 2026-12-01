"use client"

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react"
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  X,
} from "lucide-react"

type Product = {
  id: string
  name: string
  color: string
  front: string
  back: string
  frontAlt: string
  backAlt: string
}

type Swap = { from: number; to: number; sequence: number }
type Flight = { src: string; x: number; y: number; width: number; height: number; opacity: number; scale: number }

const products: Product[] = [
  {
    id: "white",
    name: "MAJOBELA OG White Tee",
    color: "White",
    front: "/products/white-front.png",
    back: "/products/white-back.png",
    frontAlt: "Front of the MAJOBELA OG White Tee, isolated on a transparent background",
    backAlt: "Back of the MAJOBELA OG White Tee with the Small Boys Can’t Relate print",
  },
  {
    id: "black",
    name: "MAJOBELA OG Black Tee",
    color: "Black",
    front: "/products/black-front.png",
    back: "/products/black-back.png",
    frontAlt: "Front of the MAJOBELA OG Black Tee, isolated on a transparent background",
    backAlt: "Back of the MAJOBELA OG Black Tee with the Small Boys Can’t Relate print",
  },
]

function ProductCard({
  product,
  index,
  onView,
  onAdd,
}: {
  product: Product
  index: number
  onView: (index: number) => void
  onAdd: (index: number) => void
}) {
  const [showBack, setShowBack] = useState(false)
  const image = showBack ? product.back : product.front
  const alt = showBack ? product.backAlt : product.frontAlt

  return (
    <article className="mb-product-card">
      <div className="mb-card-art">
        <span className="mb-card-index">0{index + 1} / 02</span>
        <img src={image} alt={alt} loading="lazy" />
        <button
          className="mb-card-view"
          type="button"
          aria-label={`Show ${product.color.toLowerCase()} tee ${showBack ? "front" : "back"}`}
          aria-pressed={showBack}
          onClick={() => setShowBack((current) => !current)}
        >
          {showBack ? "Front view" : "Back view"}
          <ArrowUpRight aria-hidden="true" />
        </button>
      </div>
      <div className="mb-card-details">
        <div>
          <h3>{product.name}</h3>
          <p>Front &amp; back print</p>
        </div>
        <div className="mb-card-actions">
          <button className="mb-text-button" type="button" onClick={() => onView(index)}>
            View tee <ArrowUpRight aria-hidden="true" />
          </button>
          <button className="mb-card-add" type="button" onClick={() => onAdd(index)}>
            Add to bag <Plus aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}

function CartPanel({
  cart,
  onClose,
  onUpdate,
}: {
  cart: Record<string, number>
  onClose: () => void
  onUpdate: (id: string, amount: number) => void
}) {
  const cartProducts = products.filter((product) => (cart[product.id] ?? 0) > 0)
  const totalItems = Object.values(cart).reduce((total, quantity) => total + quantity, 0)

  return (
    <div className="mb-overlay" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <aside className="mb-cart-panel" role="dialog" aria-modal="true" aria-labelledby="mb-cart-title">
        <div className="mb-panel-heading">
          <div>
            <p className="mb-kicker">YOUR SELECTION</p>
            <h2 id="mb-cart-title">The bag <span>({totalItems})</span></h2>
          </div>
          <button className="mb-icon-button" type="button" aria-label="Close shopping bag" onClick={onClose}>
            <X aria-hidden="true" />
          </button>
        </div>
        {cartProducts.length ? (
          <div className="mb-cart-items">
            {cartProducts.map((product) => (
              <article className="mb-cart-item" key={product.id}>
                <div className="mb-cart-thumb"><img src={product.front} alt="" /></div>
                <div className="mb-cart-item-copy">
                  <h3>{product.name}</h3>
                  <p>{product.color}</p>
                  <div className="mb-cart-quantity" aria-label={`Quantity for ${product.name}`}>
                    <button type="button" aria-label={`Remove one ${product.name}`} onClick={() => onUpdate(product.id, -1)}><Minus aria-hidden="true" /></button>
                    <span>{cart[product.id]}</span>
                    <button type="button" aria-label={`Add one ${product.name}`} onClick={() => onUpdate(product.id, 1)}><Plus aria-hidden="true" /></button>
                  </div>
                </div>
                <button className="mb-remove-item" type="button" aria-label={`Remove ${product.name} from bag`} onClick={() => onUpdate(product.id, -(cart[product.id] ?? 0))}>Remove</button>
              </article>
            ))}
          </div>
        ) : (
          <div className="mb-cart-empty">
            <ShoppingBag aria-hidden="true" />
            <p>Your bag is waiting.</p>
            <button className="mb-text-button" type="button" onClick={onClose}>Continue exploring <ArrowRight aria-hidden="true" /></button>
          </div>
        )}
        <p className="mb-cart-note">Checkout is not connected yet. Your bag is saved for this visit.</p>
      </aside>
    </div>
  )
}

export function MajobelaHome() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [showBack, setShowBack] = useState(false)
  const [transition, setTransition] = useState<Swap | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [cart, setCart] = useState<Record<string, number>>({})
  const [cartOpen, setCartOpen] = useState(false)
  const [cartBumping, setCartBumping] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [dragDelta, setDragDelta] = useState(0)
  const [isFlying, setIsFlying] = useState(false)
  const [isReturning, setIsReturning] = useState(false)
  const [isAutoPaused, setIsAutoPaused] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [flight, setFlight] = useState<Flight | null>(null)

  const activeIndexRef = useRef(0)
  const transitionRef = useRef<Swap | null>(null)
  const pendingIndexRef = useRef<number | null>(null)
  const busyRef = useRef(false)
  const sequenceRef = useRef(0)
  const dragRef = useRef<{ pointerId: number; startX: number } | null>(null)
  const heroVisualRef = useRef<HTMLDivElement>(null)
  const flyingVisualRef = useRef<HTMLDivElement>(null)
  const cartButtonRef = useRef<HTMLButtonElement>(null)
  const transitionTimerRef = useRef<number | null>(null)
  const interactionTimerRef = useRef<number | null>(null)
  const flightFrameRef = useRef<number | null>(null)
  const requestProductRef = useRef<(index: number) => void>(() => undefined)

  const product = products[activeIndex]
  const displayedIndex = transition?.to ?? activeIndex
  const displayedProduct = products[displayedIndex]
  const cartCount = Object.values(cart).reduce((total, amount) => total + amount, 0)
  const searchResults = products.filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase().trim()))

  const pauseAutoplay = useCallback((duration = 5500) => {
    setIsAutoPaused(true)
    if (interactionTimerRef.current) window.clearTimeout(interactionTimerRef.current)
    interactionTimerRef.current = window.setTimeout(() => setIsAutoPaused(false), duration)
  }, [])

  const startSwap = useCallback((nextIndex: number) => {
    if (nextIndex === activeIndexRef.current) return
    if (busyRef.current || transitionRef.current) {
      pendingIndexRef.current = nextIndex
      return
    }
    if (reducedMotion) {
      activeIndexRef.current = nextIndex
      setActiveIndex(nextIndex)
      setShowBack(false)
      return
    }

    const nextTransition: Swap = {
      from: activeIndexRef.current,
      to: nextIndex,
      sequence: ++sequenceRef.current,
    }
    transitionRef.current = nextTransition
    setTransition(nextTransition)
    setShowBack(false)
    if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current)
    transitionTimerRef.current = window.setTimeout(() => {
      activeIndexRef.current = nextIndex
      setActiveIndex(nextIndex)
      transitionRef.current = null
      setTransition(null)
      transitionTimerRef.current = null
      const queuedIndex = pendingIndexRef.current
      pendingIndexRef.current = null
      if (queuedIndex !== null && queuedIndex !== nextIndex) {
        window.setTimeout(() => requestProductRef.current(queuedIndex), 0)
      }
    }, 980)
  }, [reducedMotion])

  useEffect(() => {
    requestProductRef.current = startSwap
  }, [startSwap])

  const requestDirection = useCallback((direction: number, userInitiated = true) => {
    if (userInitiated) pauseAutoplay()
    const base = pendingIndexRef.current ?? transitionRef.current?.to ?? activeIndexRef.current
    const nextIndex = (base + direction + products.length) % products.length
    if (transitionRef.current || busyRef.current) {
      pendingIndexRef.current = nextIndex
      return
    }
    pendingIndexRef.current = null
    requestProductRef.current(nextIndex)
  }, [pauseAutoplay])

  const addToCart = (index: number, amount: number) => {
    setCart((current) => ({
      ...current,
      [products[index].id]: (current[products[index].id] ?? 0) + amount,
    }))
  }

  const updateCart = (id: string, amount: number) => {
    setCart((current) => {
      const nextAmount = Math.max(0, (current[id] ?? 0) + amount)
      if (!nextAmount) {
        const next = { ...current }
        delete next[id]
        return next
      }
      return { ...current, [id]: nextAmount }
    })
  }

  const selectProduct = (index: number) => {
    if (busyRef.current) return
    pauseAutoplay()
    setSearchOpen(false)
    setMobileMenuOpen(false)
    setShowBack(false)
    if (transitionRef.current) {
      pendingIndexRef.current = index
    } else {
      pendingIndexRef.current = null
      requestProductRef.current(index)
    }
    document.getElementById("home")?.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth" })
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (transitionRef.current || busyRef.current || event.button !== 0) return
    dragRef.current = { pointerId: event.pointerId, startX: event.clientX }
    event.currentTarget.setPointerCapture(event.pointerId)
    setIsDragging(true)
    pauseAutoplay()
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) return
    setDragDelta(event.clientX - dragRef.current.startX)
  }

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) return
    const distance = event.clientX - dragRef.current.startX
    dragRef.current = null
    setIsDragging(false)
    setDragDelta(0)
    if (Math.abs(distance) > 58) requestDirection(distance < 0 ? 1 : -1, false)
  }

  const handleBuyNow = () => {
    if (busyRef.current || transitionRef.current || !heroVisualRef.current || !cartButtonRef.current) return
    const sourceRect = heroVisualRef.current.getBoundingClientRect()
    const cartRect = cartButtonRef.current.getBoundingClientRect()
    const start = { x: sourceRect.left + sourceRect.width / 2, y: sourceRect.top + sourceRect.height / 2 }
    const end = { x: cartRect.left + cartRect.width / 2, y: cartRect.top + cartRect.height / 2 }
    const control = {
      x: start.x + (end.x - start.x) * 0.58,
      y: Math.min(start.y, end.y) - Math.min(165, window.innerHeight * 0.2),
    }
    const width = sourceRect.width
    const height = sourceRect.height
    let startedAt: number | null = null

    busyRef.current = true
    pendingIndexRef.current = null
    setIsAutoPaused(true)
    if (interactionTimerRef.current) window.clearTimeout(interactionTimerRef.current)
    setFlight({ src: showBack ? product.back : product.front, x: start.x, y: start.y, width, height, opacity: 1, scale: 1 })
    setIsFlying(true)

    const animateFlight = (now: number) => {
      if (startedAt === null) startedAt = now
      const progress = Math.min(1, (now - startedAt) / 1200)
      const eased = 1 - Math.pow(1 - progress, 3)
      const inverse = 1 - eased
      const x = inverse * inverse * start.x + 2 * inverse * eased * control.x + eased * eased * end.x
      const y = inverse * inverse * start.y + 2 * inverse * eased * control.y + eased * eased * end.y
      const visual = flyingVisualRef.current
      if (visual) {
        visual.style.left = `${x}px`
        visual.style.top = `${y}px`
        visual.style.opacity = `${Math.max(0, 1 - Math.max(0, (progress - 0.72) / 0.28))}`
        visual.style.transform = `translate(-50%, -50%) scale(${1 - eased * 0.93})`
      }

      if (progress < 1) {
        flightFrameRef.current = window.requestAnimationFrame(animateFlight)
        return
      }

      setFlight(null)
      setIsFlying(false)
      addToCart(activeIndexRef.current, quantity)
      setCartBumping(true)
      window.setTimeout(() => setCartBumping(false), 700)
      setIsReturning(true)
      window.setTimeout(() => {
        setIsReturning(false)
        busyRef.current = false
        setIsAutoPaused(false)
      }, 950)
    }

    flightFrameRef.current = window.requestAnimationFrame(animateFlight)
  }

  useEffect(() => {
    const visibility = () => setIsVisible(!document.hidden)
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updateMotion = () => setReducedMotion(motion.matches)
    document.addEventListener("visibilitychange", visibility)
    motion.addEventListener("change", updateMotion)
    updateMotion()
    return () => {
      document.removeEventListener("visibilitychange", visibility)
      motion.removeEventListener("change", updateMotion)
    }
  }, [])

  useEffect(() => {
    if (reducedMotion || isAutoPaused || !isVisible || transition || isFlying || isReturning) return
    const timer = window.setTimeout(() => {
      requestProductRef.current((activeIndexRef.current + 1) % products.length)
    }, 4700)
    return () => window.clearTimeout(timer)
  }, [activeIndex, isAutoPaused, isFlying, isReturning, isVisible, reducedMotion, transition])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCartOpen(false)
        setSearchOpen(false)
        setMobileMenuOpen(false)
        return
      }
      const target = event.target
      const onProductArrow = target instanceof HTMLElement && !!target.closest(".mb-product-controls")
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, [role='dialog']") || (!onProductArrow && target.closest("button, a")))) return
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        requestDirection(-1)
      }
      if (event.key === "ArrowRight") {
        event.preventDefault()
        requestDirection(1)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [requestDirection])

  useEffect(() => () => {
    if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current)
    if (interactionTimerRef.current) window.clearTimeout(interactionTimerRef.current)
    if (flightFrameRef.current !== null) window.cancelAnimationFrame(flightFrameRef.current)
  }, [])

  return (
    <main className="mb-site">
      <header className="mb-header" id="home">
        <a className="mb-brand" href="#home" aria-label="MAJOBELA home">MAJOBELA<span>®</span></a>
        <nav className={`mb-nav ${mobileMenuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <a href="#home" aria-current="page" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#collection" onClick={() => setMobileMenuOpen(false)}>Collection</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
        </nav>
        <div className="mb-header-actions">
          <button className="mb-mobile-menu" type="button" aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileMenuOpen} onClick={() => {
            pauseAutoplay()
            setMobileMenuOpen((open) => !open)
          }}>
            <span>{mobileMenuOpen ? "CLOSE" : "MENU"}</span>
          </button>
          <button className="mb-icon-button" type="button" aria-label="Search the collection" aria-expanded={searchOpen} onClick={() => {
            pauseAutoplay()
            setSearchOpen((open) => !open)
            setCartOpen(false)
          }}>
            {searchOpen ? <X aria-hidden="true" /> : <Search aria-hidden="true" />}
          </button>
          <button ref={cartButtonRef} className={`mb-cart-trigger ${cartBumping ? "is-bumping" : ""}`} type="button" aria-label={`Open shopping bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`} onClick={() => {
            pauseAutoplay()
            setCartOpen(true)
            setSearchOpen(false)
            setMobileMenuOpen(false)
          }}>
            <ShoppingBag aria-hidden="true" strokeWidth={1.5} />
            <span className="mb-cart-count" aria-live="polite" aria-atomic="true">{cartCount}</span>
          </button>
        </div>
        {searchOpen && (
          <div className="mb-search-panel" role="dialog" aria-label="Search collection">
            <label className="mb-search-field">
              <Search aria-hidden="true" />
              <input autoFocus value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Find your tee" aria-label="Search products" />
            </label>
            <div className="mb-search-results">
              {searchResults.length ? searchResults.map((item) => {
                const index = products.findIndex((entry) => entry.id === item.id)
                return <button key={item.id} type="button" onClick={() => selectProduct(index)}>{item.name}<ArrowUpRight aria-hidden="true" /></button>
              }) : <p>No tees match that search.</p>}
            </div>
          </div>
        )}
      </header>

      <section
        className={`mb-hero ${transition ? "is-swapping" : ""}`}
        aria-label="Featured MAJOBELA OG tees"
      >
        <div className="mb-hero-topline">
          <span>{String(displayedIndex + 1).padStart(2, "0")} / 02</span>
          <span className="mb-topline-center"><i /> ORIGINAL COLLECTION</span>
          <span>EST. IN EXPRESSION</span>
        </div>
        <p className="mb-watermark" aria-hidden="true">MAJOBELA</p>
        <div className="mb-hero-copy">
          <p className="mb-kicker"><span /> CLOTHING &amp; ESSENTIALS</p>
          <h1>Original<br />collection.</h1>
          <a href="#collection" className="mb-shop-link">Explore the collection <ArrowDown aria-hidden="true" /></a>
        </div>

        <div
          className={`mb-product-stage ${isDragging ? "is-dragging" : ""}`}
          aria-live="off"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {transition ? (
            <>
              <div className="mb-product-visual mb-swap-out" key={`out-${transition.sequence}`} aria-hidden="true">
                <img src={products[transition.from].front} alt="" draggable={false} />
              </div>
              <div className="mb-product-visual mb-swap-in" key={`in-${transition.sequence}`} aria-hidden="true">
                <img src={products[transition.to].front} alt="" draggable={false} />
              </div>
            </>
          ) : (
            <div
              ref={heroVisualRef}
              className={`mb-product-visual ${activeIndex === 0 && !isReturning ? "mb-initial-drop" : ""} ${isReturning ? "mb-return-drop" : ""} ${isFlying ? "is-hidden" : ""} ${isDragging ? "is-dragging" : ""}`}
              style={isDragging ? { transform: `translate3d(${dragDelta * 0.28}px, 0, 0) rotate(${dragDelta * 0.035}deg)` } : undefined}
            >
              <img src={showBack ? product.back : product.front} alt={showBack ? product.backAlt : product.frontAlt} fetchPriority="high" draggable={false} />
            </div>
          )}
          <div className={`mb-ground-shadow ${transition || isFlying ? "is-hidden" : ""}`} aria-hidden="true" />
        </div>

        <div className="mb-product-controls" role="group" aria-label="Featured tee controls">
          <button type="button" className="mb-round-control" aria-label="Previous product" disabled={isFlying || isReturning} onClick={() => requestDirection(-1)}><ArrowLeft aria-hidden="true" /></button>
          <span>{String(displayedIndex + 1).padStart(2, "0")} <i /> {String(products.length).padStart(2, "0")}</span>
          <button type="button" className="mb-round-control" aria-label="Next product" disabled={isFlying || isReturning} onClick={() => requestDirection(1)}><ArrowRight aria-hidden="true" /></button>
        </div>

        <div className="mb-hero-dock">
          <div className="mb-feature-details">
            <p className="mb-kicker">THE ORIGINAL TEE</p>
            <h2 key={`${displayedProduct.id}-${transition?.sequence ?? "stable"}`} className="mb-product-name" aria-live="polite">{displayedProduct.name}</h2>
            <button className="mb-view-back" type="button" aria-pressed={showBack} disabled={!!transition || isFlying || isReturning} onClick={() => {
              pauseAutoplay()
              setShowBack((current) => !current)
            }}>
              {showBack ? "View front" : "View back"} <ArrowUpRight aria-hidden="true" />
            </button>
          </div>
          <div className="mb-shopping-bar" role="group" aria-label="Product quantity and purchase">
            <div className="mb-quantity-control" role="group" aria-label="Quantity">
              <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => {
                pauseAutoplay()
                setQuantity((current) => Math.max(1, current - 1))
              }}><Minus aria-hidden="true" /></button>
              <output aria-label="Selected quantity">{quantity}</output>
              <button type="button" aria-label="Increase quantity" disabled={quantity >= 9} onClick={() => {
                pauseAutoplay()
                setQuantity((current) => Math.min(9, current + 1))
              }}><Plus aria-hidden="true" /></button>
            </div>
            <button className="mb-buy-button" type="button" disabled={!!transition || isFlying || isReturning} onClick={handleBuyNow}>
              {isFlying || isReturning ? "Adding…" : "Buy now"}
              <ArrowUpRight aria-hidden="true" />
            </button>
          </div>
        </div>
        {flight && (
          <div
            ref={flyingVisualRef}
            className="mb-flight-visual"
            style={{ left: `${flight.x}px`, top: `${flight.y}px`, width: `${flight.width}px`, height: `${flight.height}px`, opacity: flight.opacity, transform: `translate(-50%, -50%) scale(${flight.scale})` }}
            aria-hidden="true"
          >
            <img src={flight.src} alt="" draggable={false} />
          </div>
        )}
      </section>

      <section className="mb-collection" id="collection">
        <div className="mb-section-heading">
          <div>
            <p className="mb-kicker"><span /> TWO COLORWAYS / ONE ORIGINAL</p>
            <h2>The OG<br /><span>collection.</span></h2>
          </div>
          <p>MAJOBELA OG.<br />Made to be worn your way.</p>
        </div>
        <div className="mb-product-grid">
          {products.map((item, index) => <ProductCard key={item.id} product={item} index={index} onView={selectProduct} onAdd={(productIndex) => {
            pauseAutoplay()
            addToCart(productIndex, 1)
          }} />)}
        </div>
        <div className="mb-collection-foot"><span>MAJOBELA / 001</span><span>WHITE &amp; BLACK</span></div>
      </section>

      <section className="mb-about" id="about">
        <div className="mb-about-label"><span>MAJOBELA</span><span>ABOUT THE BRAND</span></div>
        <div className="mb-about-content">
          <p className="mb-kicker"><span /> A POINT OF VIEW</p>
          <h2>Style that<br />speaks <em>first.</em></h2>
          <p className="mb-about-copy">MAJOBELA is clothing. Individual style, made visible.</p>
        </div>
        <p className="mb-about-footer">ORIGINAL COLLECTION <span>01 — 02</span></p>
      </section>

      <footer className="mb-footer" id="contact">
        <a className="mb-footer-brand" href="#home">MAJOBELA</a>
        <p>CLOTHING &amp; ESSENTIALS</p>
        <a className="mb-footer-top" href="#home">Back to top <ArrowUpRight aria-hidden="true" /></a>
        <span className="mb-footer-contact">Contact details coming soon.</span>
        <span className="mb-copyright">© MAJOBELA</span>
      </footer>

      {cartOpen && <CartPanel cart={cart} onClose={() => setCartOpen(false)} onUpdate={updateCart} />}
    </main>
  )
}
