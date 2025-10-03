import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ProductCard } from "@/components/product-card"
import { products } from "@/lib/products"

export default function ShopPage() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="mb-6 text-3xl font-bold">Shop</h1>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} {...p} />
          ))}
        </div>
        <p className="mt-6 text-sm text-foreground/70">
          Note: Checkout is not enabled yet. If you’d like, I can add Stripe to accept payments.
        </p>
      </section>
      <SiteFooter />
    </main>
  )
}
