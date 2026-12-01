"use client"

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react"
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Minus,
  Plus,
} from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { PRODUCTS } from "@/lib/products"

const products = PRODUCTS

type Swap = { from: number; to: number; sequence: number }
type Flight = { src: string; x: number; y: number; width: number; height: number; opacity: number; scale: number }

export function MajobelaHome() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [showBack, setShowBack] = useState(false)
  const [transition, setTransition] = useState<Swap | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({})
  const { addItem } = useCart()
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
  const transitionTimerRef = useRef<number | null>(null)
  const interactionTimerRef = useRef<number | null>(null)
  const flightFrameRef = useRef<number | null>(null)
  const requestProductRef = useRef<(index: number) => void>(() => undefined)

  const product = products[activeIndex]
  const displayedIndex = transition?.to ?? activeIndex
  const displayedProduct = products[displayedIndex]
  const selectedOption = selectedOptions[displayedProduct.id] ?? (displayedProduct.kind === "tee" ? "M" : displayedProduct.options[0] ?? "M")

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

  const addToCart = (index: number, amount: number, selection: string) => {
    addItem(products[index].id, selection, amount)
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
    const cartButton = document.querySelector<HTMLElement>(".mb-cart-trigger")
    if (busyRef.current || transitionRef.current || !heroVisualRef.current || !cartButton) return
    const sourceRect = heroVisualRef.current.getBoundingClientRect()
    const cartRect = cartButton.getBoundingClientRect()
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
    setFlight({ src: showBack && product.back ? product.back : product.front, x: start.x, y: start.y, width, height, opacity: 1, scale: 1 })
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
      addToCart(activeIndexRef.current, quantity, selectedOption)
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
      const target = event.target
      const onProductArrow = target instanceof HTMLElement && !!target.closest(".mb-product-controls")
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, select") || (!onProductArrow && target.closest("button, a")))) return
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
    <main className="mb-home">
      <section
        className={`mb-hero ${transition ? "is-swapping" : ""}`}
        aria-label="Featured MAJOBELA products"
      >
        <div className="mb-hero-topline">
          <span>{String(displayedIndex + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}</span>
          <span className="mb-topline-center"><i /> ORIGINAL COLLECTION</span>
          <span>EST. IN EXPRESSION</span>
        </div>
        <p className="mb-watermark" aria-hidden="true">MAJOBELA</p>
        <div className="mb-hero-copy">
          <p className="mb-kicker"><span /> CLOTHING &amp; ESSENTIALS</p>
          <h1>Original<br />collection.</h1>
          <a href="/collection" className="mb-shop-link">Explore the collection <ArrowDown aria-hidden="true" /></a>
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
              <img src={showBack && product.back ? product.back : product.front} alt={showBack && product.back ? product.backAlt : product.frontAlt} fetchPriority="high" draggable={false} />
            </div>
          )}
          <div className={`mb-ground-shadow ${transition || isFlying ? "is-hidden" : ""}`} aria-hidden="true" />
        </div>

        <div className="mb-product-controls" role="group" aria-label="Featured product controls">
          <button type="button" className="mb-round-control" aria-label="Previous product" disabled={isFlying || isReturning} onClick={() => requestDirection(-1)}><ArrowLeft aria-hidden="true" /></button>
          <span>{String(displayedIndex + 1).padStart(2, "0")} <i /> {String(products.length).padStart(2, "0")}</span>
          <button type="button" className="mb-round-control" aria-label="Next product" disabled={isFlying || isReturning} onClick={() => requestDirection(1)}><ArrowRight aria-hidden="true" /></button>
        </div>

        <div className="mb-hero-dock">
          <div className="mb-feature-details">
            <p className="mb-kicker">{displayedProduct.color.toUpperCase()} {displayedProduct.kind === "cap" ? "PANEL CAP" : "TEE"}</p>
            <h2 key={`${displayedProduct.id}-${transition?.sequence ?? "stable"}`} className="mb-product-name" aria-live="polite">{displayedProduct.name}</h2>
            <p className="mb-product-meta">
              {displayedProduct.price === null ? "Price on request" : `R${displayedProduct.price}`}
              <span aria-hidden="true"> · </span>
              {displayedProduct.optionLabel === "Size" ? "Sizes XS–3XL" : "Adjustable fit"}
            </p>
            {displayedProduct.back && (
              <button className="mb-view-back" type="button" aria-pressed={showBack} disabled={!!transition || isFlying || isReturning} onClick={() => {
                pauseAutoplay()
                setShowBack((current) => !current)
              }}>
                {showBack ? "View front" : "View back"} <ArrowUpRight aria-hidden="true" />
              </button>
            )}
          </div>
          <div className="mb-shopping-bar" role="group" aria-label="Product size, quantity and purchase">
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
            <select
              className="mb-size-select"
              aria-label={`${displayedProduct.optionLabel} for ${displayedProduct.name}`}
              value={selectedOption}
              disabled={!!transition || isFlying || isReturning}
              onChange={(event) => {
                pauseAutoplay()
                setSelectedOptions((current) => ({ ...current, [displayedProduct.id]: event.target.value }))
              }}
            >
              {displayedProduct.options.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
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

    </main>
  )
}
