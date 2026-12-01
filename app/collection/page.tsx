import type { Metadata } from "next"
import { CollectionPage } from "@/components/collection-page"

export const metadata: Metadata = {
  title: "Collection — MAJOBELA",
  description: "Shop all MAJOBELA T-shirt designs. Every tee is R200 and available in sizes XS to XL.",
}

export default function CollectionRoute() {
  return <CollectionPage />
}
