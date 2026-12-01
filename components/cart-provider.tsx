"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

import { PRODUCT_SIZES, type ProductSize } from "@/lib/products"

export type CartItem = {
  productId: string
  size: ProductSize
  quantity: number
}

type CartContextValue = {
  items: CartItem[]
  itemCount: number
  addItem: (productId: string, size?: ProductSize, quantity?: number) => void
  setQuantity: (productId: string, size: ProductSize, quantity: number) => void
  removeItem: (productId: string, size: ProductSize) => void
}

const CART_STORAGE_KEY = "majobela-cart-v1"
const CartContext = createContext<CartContextValue | null>(null)

function isProductSize(size: unknown): size is ProductSize {
  return typeof size === "string" && PRODUCT_SIZES.some((availableSize) => availableSize === size)
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY)
      if (saved) {
        const parsed: unknown = JSON.parse(saved)
        if (Array.isArray(parsed)) {
          setItems(parsed.flatMap((item): CartItem[] => {
            if (!item || typeof item !== "object") return []
            const record = item as Record<string, unknown>
            if (
              typeof record.productId !== "string" ||
              typeof record.quantity !== "number" ||
              !Number.isInteger(record.quantity) ||
              record.quantity <= 0
            ) return []
            return [{
              productId: record.productId,
              quantity: record.quantity,
              size: isProductSize(record.size) ? record.size : "M",
            }]
          }))
        }
      }
    } catch {
      setItems([])
    }
    setIsReady(true)
  }, [])

  useEffect(() => {
    if (!isReady) return
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    } catch {
      return
    }
  }, [isReady, items])

  const addItem = useCallback((productId: string, size: ProductSize = "M", quantity = 1) => {
    setItems((current) => {
      const existing = current.find((item) => item.productId === productId && item.size === size)
      return existing
        ? current.map((item) => item.productId === productId && item.size === size ? { ...item, quantity: item.quantity + quantity } : item)
        : [...current, { productId, size, quantity }]
    })
  }, [])

  const setQuantity = useCallback((productId: string, size: ProductSize, quantity: number) => {
    setItems((current) => quantity > 0
      ? current.map((item) => item.productId === productId && item.size === size ? { ...item, quantity } : item)
      : current.filter((item) => item.productId !== productId || item.size !== size))
  }, [])

  const removeItem = useCallback((productId: string, size: ProductSize) => {
    setItems((current) => current.filter((item) => item.productId !== productId || item.size !== size))
  }, [])

  const value = useMemo(() => ({
    items,
    itemCount: items.reduce((total, item) => total + item.quantity, 0),
    addItem,
    setQuantity,
    removeItem,
  }), [addItem, items, removeItem, setQuantity])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const value = useContext(CartContext)
  if (!value) throw new Error("useCart must be used inside CartProvider")
  return value
}
