"use client"

import { useMemo, useState, type FormEvent } from "react"
import { Minus, Plus, Trash2 } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { PRODUCTS } from "@/lib/products"

const MAIN_WHATSAPP_NUMBER = "27764582414"

export function CartPage() {
  const { items, setQuantity, removeItem } = useCart()
  const [fullName, setFullName] = useState("")
  const [contactNumber, setContactNumber] = useState("")
  const [validationMessage, setValidationMessage] = useState("")
  const cartProducts = useMemo(() => items.flatMap((item) => {
    const product = PRODUCTS.find((entry) => entry.id === item.productId)
    return product ? [{ ...item, product }] : []
  }), [items])
  const totalQuantity = cartProducts.reduce((total, item) => total + item.quantity, 0)
  const merchandiseSubtotal = cartProducts.reduce((total, item) => total + (item.product.price ?? 0) * item.quantity, 0)
  const hasUnpricedProducts = cartProducts.some((item) => item.product.price === null)

  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = fullName.trim()
    const phone = contactNumber.trim()
    if (!cartProducts.length) {
      setValidationMessage("Add a product to your cart before placing an order.")
      return
    }
    if (!name || !phone) {
      setValidationMessage("Enter your full name and contact number to continue.")
      return
    }

    const orderLines = cartProducts.map(({ product, selection, quantity }) => {
      const details = [
        `- Product: ${product.name}`,
        `  Colour: ${product.color}`,
        `  ${product.optionLabel}: ${selection}`,
        `  Quantity: ${quantity}`,
      ]
      if (product.price !== null) {
        details.push(`  Unit price: R${product.price}`, `  Line total: R${product.price * quantity}`)
      } else {
        details.push("  Price: Please confirm with MAJOBELA")
      }
      return details.join("\n")
    }).join("\n")
    const message = [
      "Hello MAJOBELA! I would like to place an order.",
      "",
      "ORDER DETAILS:",
      orderLines,
      hasUnpricedProducts
        ? `Known-price subtotal (excludes products awaiting a quote): R${merchandiseSubtotal}`
        : `Merchandise subtotal: R${merchandiseSubtotal}`,
      "",
      "CUSTOMER DETAILS:",
      `Full name: ${name}`,
      `Contact number: ${phone}`,
      "",
      "Please confirm the availability and next steps for my order.",
      "",
      "Thank you!",
    ].join("\n")

    setValidationMessage("")
    window.open(`https://wa.me/${MAIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer")
  }

  return (
    <main className="mb-page mb-cart-page">
      <header className="mb-page-heading">
        <p className="mb-kicker"><span /> YOUR SELECTION</p>
        <h1>Your bag<span> ({totalQuantity})</span></h1>
        <p>Review your MAJOBELA products before reaching out on WhatsApp.</p>
      </header>

      <div className="mb-cart-layout">
        <section className="mb-cart-review" aria-label="Cart items">
          {cartProducts.length ? cartProducts.map(({ product, selection, quantity }) => (
            <article className="mb-cart-page-item" key={`${product.id}-${selection}`}>
              <div className="mb-cart-page-image"><img src={product.front} alt={product.frontAlt} /></div>
              <div className="mb-cart-page-copy">
                <p className="mb-kicker">{product.color} · {product.optionLabel.toUpperCase()} {selection}</p>
                <h2>{product.name}</h2>
                <p>{product.price === null ? "Price on request" : `R${product.price} each`}</p>
                <div className="mb-cart-quantity" aria-label={`Quantity for ${product.name}, ${product.optionLabel.toLowerCase()} ${selection}`}>
                  <button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => setQuantity(product.id, selection, quantity - 1)}><Minus aria-hidden="true" /></button>
                  <span>{quantity}</span>
                  <button type="button" aria-label={`Increase ${product.name} quantity`} onClick={() => setQuantity(product.id, selection, quantity + 1)}><Plus aria-hidden="true" /></button>
                </div>
              </div>
              <button className="mb-cart-remove" type="button" onClick={() => removeItem(product.id, selection)}>
                <Trash2 aria-hidden="true" /><span>Remove</span>
              </button>
            </article>
          )) : (
            <div className="mb-cart-empty-state">
              <p>Your bag is waiting.</p>
              <a className="mb-text-button" href="/collection">Explore the collection <span aria-hidden="true">→</span></a>
            </div>
          )}
          <p className="mb-cart-price-note">
            {hasUnpricedProducts ? "Known-price subtotal" : "Merchandise subtotal"}: R{merchandiseSubtotal}. {hasUnpricedProducts ? "Cap pricing will be confirmed with MAJOBELA." : "Delivery details can be confirmed with MAJOBELA on WhatsApp."}
          </p>
        </section>

        <form className="mb-checkout-form" onSubmit={placeOrder} noValidate>
          <p className="mb-kicker"><span /> ORDER VIA WHATSAPP</p>
          <h2>Customer details</h2>
          <label htmlFor="customer-name">Full name <span>*</span></label>
          <input id="customer-name" name="name" autoComplete="name" required value={fullName} onChange={(event) => setFullName(event.target.value)} />
          <label htmlFor="customer-phone">Contact number <span>*</span></label>
          <input id="customer-phone" name="telephone" type="tel" autoComplete="tel" required value={contactNumber} onChange={(event) => setContactNumber(event.target.value)} />
          <p className="mb-checkout-disclaimer">Your order details will open in WhatsApp for you to review and send. No payment or order confirmation happens on this website.</p>
          {validationMessage && <p className="mb-validation-message" role="alert">{validationMessage}</p>}
          <button className="mb-order-button" type="submit" disabled={!cartProducts.length}>ORDER VIA WHATSAPP <span aria-hidden="true">↗</span></button>
          <a className="mb-whatsapp-help" href="https://wa.me/27764582414" target="_blank" rel="noreferrer">Need help? +27 76 458 2414</a>
        </form>
      </div>
    </main>
  )
}
