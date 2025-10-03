import Link from "next/link"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { currency } from "@/lib/products"

export function ProductCard({
  slug,
  name,
  price,
  imageUrl,
  description,
}: {
  slug: string
  name: string
  price: number
  imageUrl: string
  description: string
}) {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-border bg-card">
      <Link href={`/shop/${slug}`}>
        <img src={imageUrl || "/placeholder.svg"} alt={`${name} product image`} className="h-56 w-full object-cover" />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <Link href={`/shop/${slug}`} className="hover:text-primary">
            <h3 className="text-base font-semibold">{name}</h3>
          </Link>
          <p className="mt-1 text-sm text-foreground/70">{description}</p>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-primary font-semibold">{currency.format(price)}</span>
          <AddToCartButton slug={slug} name={name} price={price} imageUrl={imageUrl} />
        </div>
      </div>
    </div>
  )
}
