export const PRODUCT_SIZES = ["XS", "S", "M", "L", "XL"] as const

export type ProductSize = (typeof PRODUCT_SIZES)[number]

export type Product = {
  id: string
  name: string
  color: string
  price: number
  front: string
  back?: string
  frontAlt: string
  backAlt?: string
}

export const PRODUCTS: Product[] = [
  {
    id: "white",
    name: "MAJOBELA OG White Tee",
    color: "White",
    price: 200,
    front: "/products/white-front.png",
    back: "/products/white-back.png",
    frontAlt: "Front of a white MAJOBELA OG T-shirt with black chest lettering",
    backAlt: "Back of the white MAJOBELA OG T-shirt with the Small Boys Can’t Relate print",
  },
  {
    id: "black",
    name: "MAJOBELA OG Black Tee",
    color: "Black",
    price: 200,
    front: "/products/black-front.png",
    back: "/products/black-back.png",
    frontAlt: "Front of a black MAJOBELA OG T-shirt with white chest lettering",
    backAlt: "Back of the black MAJOBELA OG T-shirt with the Small Boys Can’t Relate print",
  },
  {
    id: "show-me-your-money",
    name: "Show Me Your Money Tee",
    color: "Black",
    price: 200,
    front: "/products/show-me-your-money.png",
    frontAlt: "Black MAJOBELA T-shirt printed with ‘Show me your money, show me your power’",
  },
  {
    id: "hem-logo",
    name: "MAJOBELA Hem Logo Tee",
    color: "Black",
    price: 200,
    front: "/products/hem-logo.png",
    frontAlt: "Black MAJOBELA T-shirt with a small chest mark and large MAJO lettering at the hem",
  },
  {
    id: "bold-logo-white",
    name: "MAJOBELA Bold Logo Tee — White",
    color: "White",
    price: 200,
    front: "/products/bold-logo-white.png",
    frontAlt: "White T-shirt with bold black MAJOBELA lettering across the chest",
  },
  {
    id: "bold-logo-black",
    name: "MAJOBELA Bold Logo Tee — Black",
    color: "Black",
    price: 200,
    front: "/products/bold-logo-black.png",
    frontAlt: "Black T-shirt with bold white MAJOBELA lettering across the chest",
  },
  {
    id: "small-boys-white",
    name: "Small Boys Can’t Relate Tee — White",
    color: "White",
    price: 200,
    front: "/products/small-boys-white.png",
    frontAlt: "White T-shirt with the MAJOBELA Small Boys Can’t Relate circular chest print",
  },
  {
    id: "small-boys-black",
    name: "Small Boys Can’t Relate Tee — Black",
    color: "Black",
    price: 200,
    front: "/products/small-boys-black.png",
    frontAlt: "Black T-shirt with the MAJOBELA Small Boys Can’t Relate circular chest print",
  },
]
