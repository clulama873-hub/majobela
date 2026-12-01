import type { Metadata } from "next"
import { CollectionPage } from "@/components/collection-page"

export const metadata: Metadata = {
  title: "Collection — MAJOBELA",
  description: "Explore the MAJOBELA OG tee collection in white and black.",
}

export default function CollectionRoute() {
  return <CollectionPage />
}
