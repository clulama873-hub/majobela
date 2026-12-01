"use client"

import { useState } from "react"
import { ArrowUpRight, Plus } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { PRODUCTS } from "@/lib/products"

export function CollectionPage() {
  const [backViews, setBackViews] = useState<Record<string, boolean>>({})
  const { addItem } = useCart()

  return (
    <main className="mb-page mb-collection-page">
      <section className="mb-collection">
        <div className="mb-section-heading">
          <div>
            <p className="mb-kicker"><span /> TWO COLORWAYS / ONE ORIGINAL</p>
            <h1>The OG<br /><span>collection.</span></h1>
          </div>
          <p>MAJOBELA OG.<br />Made to be worn your way.</p>
        </div>
        <div className="mb-product-grid">
          {PRODUCTS.map((product, index) => {
            const showBack = Boolean(backViews[product.id])
            return (
              <article className="mb-product-card" key={product.id}>
                <div className="mb-card-art">
                  <span className="mb-card-index">0{index + 1} / 02</span>
                  <img src={showBack ? product.back : product.front} alt={showBack ? product.backAlt : product.frontAlt} />
                  <button
                    className="mb-card-view"
                    type="button"
                    aria-pressed={showBack}
                    onClick={() => setBackViews((current) => ({ ...current, [product.id]: !current[product.id] }))}
                  >
                    {showBack ? "Front view" : "Back view"}<ArrowUpRight aria-hidden="true" />
                  </button>
                </div>
                <div className="mb-card-details">
                  <div>
                    <h2>{product.name}</h2>
                    <p>Front &amp; back print · {product.color}</p>
                  </div>
                  <button className="mb-card-add" type="button" onClick={() => addItem(product.id)}>
                    Add to bag <Plus aria-hidden="true" />
                  </button>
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
