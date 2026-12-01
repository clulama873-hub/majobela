"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { PRODUCTS } from "@/lib/products"

const teeCount = PRODUCTS.filter((product) => product.kind === "tee").length
const capCount = PRODUCTS.filter((product) => product.kind === "cap").length

export function CollectionPage() {
  const [selectedViews, setSelectedViews] = useState<Record<string, number>>({})
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({})
  const { addItem } = useCart()

  return (
    <main className="mb-page mb-collection-page">
      <section className="mb-collection">
        <div className="mb-section-heading">
          <div>
            <p className="mb-kicker"><span /> {String(teeCount).padStart(2, "0")} TEE DESIGNS / {String(capCount).padStart(2, "0")} PANEL CAPS</p>
            <h1>The full<br /><span>collection.</span></h1>
          </div>
          <p>T-shirts R200 each.<br />Sizes XS–3XL. Adjustable caps.</p>
        </div>
        <div className="mb-product-grid">
          {PRODUCTS.map((product, index) => {
            const selectedView = selectedViews[product.id] ?? 0
            const image = product.gallery[selectedView] ?? product.gallery[0]
            const selectedOption = selectedOptions[product.id] ?? (product.kind === "tee" ? "M" : product.options[0] ?? "M")
            const optionSummary = product.optionLabel === "Size" ? "XS–3XL" : "Adjustable"

            return (
              <article className="mb-product-card" key={product.id}>
                <div className="mb-card-art">
                  <span className="mb-card-index">{String(index + 1).padStart(2, "0")} / {String(PRODUCTS.length).padStart(2, "0")}</span>
                  <img src={image.src} alt={image.alt} loading="lazy" />
                </div>
                {product.gallery.length > 1 && (
                  <div className="mb-gallery-thumbnails" role="group" aria-label={`${product.name} image views`}>
                    {product.gallery.map((view, viewIndex) => (
                      <button
                        className="mb-gallery-thumbnail"
                        key={view.src}
                        type="button"
                        aria-label={`Show ${view.label.toLowerCase()} view of ${product.name}`}
                        aria-pressed={selectedView === viewIndex}
                        onClick={() => setSelectedViews((current) => ({ ...current, [product.id]: viewIndex }))}
                      >
                        <img src={view.src} alt="" loading="lazy" />
                        <span>{view.label}</span>
                      </button>
                    ))}
                  </div>
                )}
                <div className="mb-card-details">
                  <div>
                    <h2>{product.name}</h2>
                    <p>{product.color} · {product.price === null ? "Price on request" : `R${product.price}`} · {optionSummary}</p>
                  </div>
                  <div className="mb-card-actions">
                    <label className="sr-only" htmlFor={`option-${product.id}`}>{product.optionLabel} for {product.name}</label>
                    <select
                      id={`option-${product.id}`}
                      className="mb-card-size-select"
                      aria-label={`${product.optionLabel} for ${product.name}`}
                      value={selectedOption}
                      onChange={(event) => setSelectedOptions((current) => ({ ...current, [product.id]: event.target.value }))}
                    >
                      {product.options.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                    <button className="mb-card-add" type="button" onClick={() => addItem(product.id, selectedOption)}>
                      Add to bag <Plus aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
        <div className="mb-collection-foot"><span>MAJOBELA / 001</span><span>WHITE &amp; BLACK</span></div>
      </section>
    </main>
  )
}
