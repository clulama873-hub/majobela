"use client"

import { useState } from "react"
import { ArrowUpRight, Plus } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { PRODUCT_SIZES, PRODUCTS, type ProductSize } from "@/lib/products"

export function CollectionPage() {
  const [backViews, setBackViews] = useState<Record<string, boolean>>({})
  const [selectedSizes, setSelectedSizes] = useState<Record<string, ProductSize>>({})
  const { addItem } = useCart()

  return (
    <main className="mb-page mb-collection-page">
      <section className="mb-collection">
        <div className="mb-section-heading">
          <div>
            <p className="mb-kicker"><span /> {String(PRODUCTS.length).padStart(2, "0")} TEE DESIGNS / ONE COLLECTION</p>
            <h1>The tee<br /><span>collection.</span></h1>
          </div>
          <p>R200 each.<br />Available in XS, S, M, L &amp; XL.</p>
        </div>
        <div className="mb-product-grid">
          {PRODUCTS.map((product, index) => {
            const showBack = Boolean(backViews[product.id])
            return (
              <article className="mb-product-card" key={product.id}>
                <div className="mb-card-art">
                  <span className="mb-card-index">{String(index + 1).padStart(2, "0")} / {String(PRODUCTS.length).padStart(2, "0")}</span>
                  <img src={showBack && product.back ? product.back : product.front} alt={showBack && product.back ? product.backAlt : product.frontAlt} />
                  {product.back && (
                    <button
                      className="mb-card-view"
                      type="button"
                      aria-pressed={showBack}
                      onClick={() => setBackViews((current) => ({ ...current, [product.id]: !current[product.id] }))}
                    >
                      {showBack ? "Front view" : "Back view"}<ArrowUpRight aria-hidden="true" />
                    </button>
                  )}
                </div>
                <div className="mb-card-details">
                  <div>
                    <h2>{product.name}</h2>
                    <p>{product.color} · R{product.price} · Sizes XS–XL</p>
                  </div>
                  <div className="mb-card-actions">
                    <select
                      className="mb-card-size-select"
                      aria-label={`Size for ${product.name}`}
                      value={selectedSizes[product.id] ?? "M"}
                      onChange={(event) => setSelectedSizes((current) => ({ ...current, [product.id]: event.target.value as ProductSize }))}
                    >
                      {PRODUCT_SIZES.map((size) => <option key={size} value={size}>{size}</option>)}
                    </select>
                    <button className="mb-card-add" type="button" onClick={() => addItem(product.id, selectedSizes[product.id] ?? "M")}>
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
