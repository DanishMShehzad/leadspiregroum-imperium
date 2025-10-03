export type Product = {
  slug: string
  name: string
  price: number
  imageUrl: string
  description: string
}

export const products: Product[] = [
  {
    slug: "hoodie-black-gold",
    name: "Leadspire Hoodie — Black/Gold",
    price: 55,
    imageUrl: "/leadspire-black-gold-hoodie.jpg",
    description: "Soft fleece, classic fit, brand gold logo.",
  },
  {
    slug: "hoodie-charcoal",
    name: "Leadspire Hoodie — Charcoal",
    price: 55,
    imageUrl: "/leadspire-charcoal-hoodie.jpg",
    description: "Everyday charcoal, subtle chest mark.",
  },
  {
    slug: "hoodie-white-gold",
    name: "Leadspire Hoodie — White/Gold",
    price: 55,
    imageUrl: "/leadspire-white-gold-hoodie.jpg",
    description: "High-contrast white with gold detailing.",
  },
]

export const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })
