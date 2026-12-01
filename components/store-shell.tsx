"use client"

import type { ReactNode } from "react"
import { CartProvider } from "@/components/cart-provider"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export function StoreShell({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <div className="mb-site">
        <SiteHeader />
        {children}
        <SiteFooter />
      </div>
    </CartProvider>
  )
}
