import type { Metadata } from "next"
import { CartPage } from "@/components/cart-page"

export const metadata: Metadata = {
  title: "Your Cart — MAJOBELA",
  description: "Review your MAJOBELA selection and place an order via WhatsApp.",
}

export default function CartRoute() {
  return <CartPage />
}
