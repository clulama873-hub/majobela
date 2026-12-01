"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { ShoppingBag } from "lucide-react"
import { useCart } from "@/components/cart-provider"

const navigation = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/collection" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const { itemCount } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartBumping, setCartBumping] = useState(false)

  useEffect(() => {
    if (!itemCount) return
    setCartBumping(true)
    const timeout = window.setTimeout(() => setCartBumping(false), 700)
    return () => window.clearTimeout(timeout)
  }, [itemCount])

  useEffect(() => setMenuOpen(false), [pathname])

  return (
    <header className="mb-header">
      <Link className="mb-brand" href="/" aria-label="MAJOBELA home">MAJOBELA<span>®</span></Link>
      <button
        className="mb-mobile-menu"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="majobela-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span>{menuOpen ? "CLOSE" : "MENU"}</span>
      </button>
      <nav id="majobela-navigation" className={`mb-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
        {navigation.map(({ label, href }) => (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      <div className="mb-header-actions">
        <Link
          className={`mb-cart-trigger ${cartBumping ? "is-bumping" : ""}`}
          href="/cart"
          aria-label={`Open cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
          aria-current={pathname === "/cart" ? "page" : undefined}
        >
          <ShoppingBag aria-hidden="true" strokeWidth={1.5} />
          <span className="mb-cart-count" aria-live="polite" aria-atomic="true">{itemCount}</span>
        </Link>
      </div>
    </header>
  )
}
