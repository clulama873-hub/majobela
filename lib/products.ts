export type Product = {
  id: string
  name: string
  color: string
  front: string
  back: string
  frontAlt: string
  backAlt: string
}

export const PRODUCTS: Product[] = [
  {
    id: "white",
    name: "MAJOBELA OG White Tee",
    color: "White",
    front: "/products/white-front.png",
    back: "/products/white-back.png",
    frontAlt: "Front of the MAJOBELA OG White Tee, isolated on a transparent background",
    backAlt: "Back of the MAJOBELA OG White Tee with the Small Boys Can’t Relate print",
  },
  {
    id: "black",
    name: "MAJOBELA OG Black Tee",
    color: "Black",
    front: "/products/black-front.png",
    back: "/products/black-back.png",
    frontAlt: "Front of the MAJOBELA OG Black Tee, isolated on a transparent background",
    backAlt: "Back of the MAJOBELA OG Black Tee with the Small Boys Can’t Relate print",
  },
]
