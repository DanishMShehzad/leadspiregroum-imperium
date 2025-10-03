"use client"

import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "@/hooks/use-cart"
import { currency } from "@/lib/products"

export default function CartPage() {
  const { items, subtotal, updateQty, removeItem } = useCart()

  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="mb-6 text-3xl font-bold">Your cart</h1>

        {items.length === 0 ? (
          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-foreground/80">Your cart is empty.</p>
            <Link
              href="/shop"
              className="mt-4 inline-block rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-3">
            <div className="md:col-span-2 space-y-4">
              {items.map((it) => (
                <div key={it.slug} className="flex items-center gap-4 rounded-lg border border-border bg-card p-4">
                  <img
                    src={it.imageUrl || "/placeholder.svg"}
                    alt={it.name}
                    className="h-20 w-20 rounded object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-semibold">{it.name}</p>
                    <p className="text-sm text-foreground/70">{currency.format(it.price)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <label htmlFor={`qty-${it.slug}`} className="sr-only">
                      Quantity
                    </label>
                    <Input
                      id={`qty-${it.slug}`}
                      type="number"
                      min={1}
                      value={it.qty}
                      onChange={(e) => updateQty(it.slug, Number(e.target.value))}
                      className="w-20"
                    />
                    <Button variant="outline" onClick={() => removeItem(it.slug)}>
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="rounded-lg border border-border bg-card p-6">
              <h2 className="mb-3 text-lg font-semibold">Order summary</h2>
              <div className="flex items-center justify-between text-sm">
                <span>Subtotal</span>
                <span className="font-semibold text-primary">{currency.format(subtotal)}</span>
              </div>
              <p className="mt-2 text-xs text-foreground/70">Taxes and shipping calculated at checkout.</p>
              <Link href="/checkout" className="mt-6 block">
                <Button className="w-full bg-primary text-primary-foreground hover:opacity-90">Checkout</Button>
              </Link>
              <Link href="/shop" className="mt-3 block text-center text-sm hover:text-primary">
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </section>
      <SiteFooter />
    </main>
  )
}
