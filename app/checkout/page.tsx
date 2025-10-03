"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useCart } from "@/hooks/use-cart"
import { currency } from "@/lib/products"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, subtotal, clear } = useCart()

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault()
    clear()
    router.push("/shop?success=1")
  }

  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="mb-6 text-3xl font-bold">Checkout</h1>
        <div className="grid gap-8 md:grid-cols-3">
          <form onSubmit={placeOrder} className="md:col-span-2 space-y-4 rounded-lg border border-border bg-card p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium">Full name</label>
                <Input required placeholder="Your name" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Email</label>
                <Input type="email" required placeholder="you@example.com" />
              </div>
              <div className="md:col-span-2">
                <label className="mb-1 block text-sm font-medium">Address</label>
                <Input required placeholder="Street address" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">City</label>
                <Input required />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">State/Region</label>
                <Input required />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Postal code</label>
                <Input required />
              </div>
              <div className="md:col-span-2">
                <label className="mb-1 block text-sm font-medium">Notes (optional)</label>
                <Textarea placeholder="Delivery instructions…" />
              </div>
            </div>

            <Button type="submit" className="mt-2 bg-primary text-primary-foreground hover:opacity-90">
              Place order (demo)
            </Button>
          </form>

          <aside className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-3 text-lg font-semibold">Order summary</h2>
            <div className="space-y-3">
              {items.map((it) => (
                <div key={it.slug} className="flex items-center justify-between text-sm">
                  <span className="text-foreground/80">
                    {it.name} × {it.qty}
                  </span>
                  <span className="font-semibold">{currency.format(it.price * it.qty)}</span>
                </div>
              ))}
              <div className="mt-4 flex items-center justify-between border-t border-border pt-4 font-semibold">
                <span>Total</span>
                <span className="text-primary">{currency.format(subtotal)}</span>
              </div>
              <p className="text-xs text-foreground/70">
                Payments are not enabled in this demo. I can wire up Stripe when you’re ready.
              </p>
            </div>
          </aside>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
