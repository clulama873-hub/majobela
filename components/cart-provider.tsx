"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { PRODUCTS } from "@/lib/products"

export type CartItem = {
  productId: string
  selection: string
  quantity: number
}

type CartContextValue = {
  items: CartItem[]
  itemCount: number
  addItem: (productId: string, selection: string, quantity?: number) => void
  setQuantity: (productId: string, selection: string, quantity: number) => void
  removeItem: (productId: string, selection: string) => void
}

const CART_STORAGE_KEY = "majobela-cart-v1"
const CartContext = createContext<CartContextValue | null>(null)

function getDefaultSelection(productId: string) {
  const product = PRODUCTS.find((entry) => entry.id === productId)
  return product?.kind === "tee" ? "M" : product?.options[0] ?? "M"
}

function isProductSelection(productId: string, selection: unknown): selection is string {
  const product = PRODUCTS.find((entry) => entry.id === productId)
  return typeof selection === "string" && Boolean(product?.options.includes(selection))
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
              record.quantity <= 0 ||
              !PRODUCTS.some((product) => product.id === record.productId)
            ) return []

            const selection = isProductSelection(record.productId, record.selection)
              ? record.selection
              : isProductSelection(record.productId, record.size)
                ? record.size
                : getDefaultSelection(record.productId)

            return [{ productId: record.productId, quantity: record.quantity, selection }]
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

  const addItem = useCallback((productId: string, selection: string, quantity = 1) => {
    if (!isProductSelection(productId, selection) || !Number.isInteger(quantity) || quantity <= 0) return
    setItems((current) => {
      const existing = current.find((item) => item.productId === productId && item.selection === selection)
      return existing
        ? current.map((item) => item.productId === productId && item.selection === selection ? { ...item, quantity: item.quantity + quantity } : item)
        : [...current, { productId, selection, quantity }]
    })
  }, [])

  const setQuantity = useCallback((productId: string, selection: string, quantity: number) => {
    setItems((current) => quantity > 0
      ? current.map((item) => item.productId === productId && item.selection === selection ? { ...item, quantity } : item)
      : current.filter((item) => item.productId !== productId || item.selection !== selection))
  }, [])

  const removeItem = useCallback((productId: string, selection: string) => {
    setItems((current) => current.filter((item) => item.productId !== productId || item.selection !== selection))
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
