import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { products, currency } from "@/lib/products"
import { notFound } from "next/navigation"
import { AddToCartButton } from "@/components/add-to-cart-button"

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug)
  if (!product) return notFound()

  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <img
              src={product.imageUrl || "/placeholder.svg"}
              alt={`${product.name} image`}
              className="h-[420px] w-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-4">
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <p className="text-lg text-primary font-semibold">{currency.format(product.price)}</p>
            <p className="text-foreground/80">{product.description}</p>
            <div className="mt-4">
              <AddToCartButton
                slug={product.slug}
                name={product.name}
                price={product.price}
                imageUrl={product.imageUrl}
              />
            </div>
            <p className="mt-6 text-sm text-foreground/70">Free returns within 30 days. Ships in 2–3 business days.</p>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
