export const PRODUCT_SIZES = ["XS", "S", "M", "L", "XL", "2XL", "3XL"] as const

export type ProductSize = (typeof PRODUCT_SIZES)[number]
export type ProductKind = "tee" | "cap"

export type ProductImage = {
  src: string
  alt: string
  label: string
}

export type Product = {
  id: string
  name: string
  color: string
  kind: ProductKind
  price: number | null
  optionLabel: "Size" | "Fit"
  options: string[]
  front: string
  back?: string
  frontAlt: string
  backAlt?: string
  gallery: ProductImage[]
}

function tee(
  id: string,
  name: string,
  color: string,
  front: string,
  frontAlt: string,
  back?: string,
  backAlt?: string,
): Product {
  return {
    id,
    name,
    color,
    kind: "tee",
    price: 200,
    optionLabel: "Size",
    options: [...PRODUCT_SIZES],
    front,
    back,
    frontAlt,
    backAlt,
    gallery: [
      { src: front, alt: frontAlt, label: "Front" },
      ...(back && backAlt ? [{ src: back, alt: backAlt, label: "Back" }] : []),
    ],
  }
}

function cap(id: string, name: string, color: string, front: string, gallery: ProductImage[]): Product {
  const frontAlt = `Front view of the ${name}, a ${color.toLowerCase()} MAJOBELA five-panel cap`
  return {
    id,
    name,
    color,
    kind: "cap",
    price: null,
    optionLabel: "Fit",
    options: ["Adjustable"],
    front,
    frontAlt,
    gallery,
  }
}

export const PRODUCTS: Product[] = [
  tee(
    "white",
    "MAJOBELA OG White Tee",
    "White",
    "/products/white-front.png",
    "Front of a white MAJOBELA OG T-shirt with black chest lettering",
    "/products/white-back.png",
    "Back of the white MAJOBELA OG T-shirt",
  ),
  tee(
    "black",
    "MAJOBELA OG Black Tee",
    "Black",
    "/products/black-front.png",
    "Front of a black MAJOBELA OG T-shirt with white chest lettering",
    "/products/black-back.png",
    "Back of the black MAJOBELA OG T-shirt",
  ),
  tee(
    "show-me-your-money",
    "Show Me Your Money Tee",
    "Black",
    "/products/show-me-your-money.png",
    "Black MAJOBELA T-shirt printed with ‘Show me your money, show me your power’",
    "/products/show-me-your-money-back.png",
    "Back of the black Show Me Your Money T-shirt",
  ),
  tee(
    "hem-logo",
    "MAJOBELA Hem Logo Tee",
    "Black",
    "/products/hem-logo.png",
    "Black MAJOBELA T-shirt with a small chest mark and large MAJO lettering at the hem",
    "/products/hem-logo-back.png",
    "Back of the black MAJOBELA Hem Logo T-shirt with BELA lettering at the hem",
  ),
  tee(
    "bold-logo-white",
    "MAJOBELA Bold Logo Tee — White",
    "White",
    "/products/bold-logo-white.png",
    "White T-shirt with bold black MAJOBELA lettering across the chest",
    "/products/bold-logo-white-back.png",
    "Back of the white MAJOBELA Bold Logo T-shirt",
  ),
  tee(
    "bold-logo-black",
    "MAJOBELA Bold Logo Tee — Black",
    "Black",
    "/products/bold-logo-black.png",
    "Black T-shirt with bold white MAJOBELA lettering across the chest",
    "/products/bold-logo-black-back.png",
    "Back of the black MAJOBELA Bold Logo T-shirt",
  ),
  tee(
    "small-boys-white",
    "Small Boys Can’t Relate Tee — White",
    "White",
    "/products/small-boys-white.png",
    "White T-shirt with the MAJOBELA Small Boys Can’t Relate circular chest print",
    "/products/small-boys-white-back.png",
    "Back of the white Small Boys Can’t Relate T-shirt with bold black lettering",
  ),
  tee(
    "small-boys-black",
    "Small Boys Can’t Relate Tee — Black",
    "Black",
    "/products/small-boys-black.png",
    "Black T-shirt with the MAJOBELA Small Boys Can’t Relate circular chest print",
    "/products/small-boys-black-back.png",
    "Back of the black Small Boys Can’t Relate T-shirt with a circular MAJOBELA print",
  ),
  cap(
    "panel-cap-blue",
    "MAJOBELA Panel Cap — Blue Logo",
    "Black / blue logo",
    "/products/panel-cap-blue-front.png",
    [
      { src: "/products/panel-cap-blue-front.png", alt: "Front view of the black MAJOBELA panel cap with a blue logo", label: "Front" },
      { src: "/products/panel-cap-blue-angle.png", alt: "Three-quarter view of the black MAJOBELA panel cap with a blue logo", label: "Angle" },
      { src: "/products/panel-cap-blue-side.png", alt: "Side view of the black MAJOBELA panel cap with a blue logo", label: "Side" },
      { src: "/products/panel-cap-blue-back.png", alt: "Back view of the black MAJOBELA panel cap with an adjustable strap", label: "Back" },
    ],
  ),
  cap(
    "panel-cap-red",
    "MAJOBELA Panel Cap — Red Logo",
    "Black / red logo",
    "/products/panel-cap-red-front.png",
    [
      { src: "/products/panel-cap-red-front.png", alt: "Front view of the black MAJOBELA panel cap with a red logo", label: "Front" },
      { src: "/products/panel-cap-red-angle.png", alt: "Three-quarter view of the black MAJOBELA panel cap with a red logo", label: "Angle" },
      { src: "/products/panel-cap-red-side.png", alt: "Side view of the black MAJOBELA panel cap with a red logo", label: "Side" },
      { src: "/products/panel-cap-red-back.png", alt: "Back view of the black MAJOBELA panel cap with an adjustable strap", label: "Back" },
    ],
  ),
]
