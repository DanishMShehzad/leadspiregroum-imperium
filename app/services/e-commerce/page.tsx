import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import Link from "next/link"

export default function ECommercePage() {
  return (
    <main>
      <SiteHeader />
      <section className="relative isolate overflow-hidden bg-muted/10">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-primary">E‑Commerce</h1>
              <p className="mt-4 text-foreground/85">
                From sourcing to storefront, we build brands with strong unit economics and retention‑driven customer
                journeys.
              </p>
              <ul className="mt-6 grid gap-2 text-foreground/85">
                <li className="flex items-start gap-3">
                  <span className="h-2 w-2 translate-y-2 rounded-full bg-primary" />
                  Product sourcing & supplier relationships
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-2 w-2 translate-y-2 rounded-full bg-primary" />
                  Branding, content, and storefront optimization
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-2 w-2 translate-y-2 rounded-full bg-primary" />
                  Fulfillment & customer success systems
                </li>
              </ul>
            </div>
            <div className="rounded-lg border bg-background p-2">
              <img
                alt="Leadspire e‑commerce brand building"
                className="h-64 w-full rounded-md object-cover"
                src="/ecommerce-packaging-and-storefront-concept-on-dark.jpg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold text-primary">Go‑to‑Market Playbook</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">1. Find Fit</h3>
            <p className="mt-2 text-foreground/85">Validate demand, unit economics, and supplier reliability.</p>
          </div>
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">2. Build Brand</h3>
            <p className="mt-2 text-foreground/85">
              Ownable positioning, compelling content, and optimized storefront UX.
            </p>
          </div>
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">3. Scale & Retain</h3>
            <p className="mt-2 text-foreground/85">Lifecycle marketing, LTV uplift, and operational excellence.</p>
          </div>
        </div>
      </section>

      <section className="bg-muted/10">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-semibold text-primary">By the Numbers</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-lg border bg-background p-6 text-center">
              <div className="text-3xl font-bold text-primary">3×</div>
              <div className="mt-1 text-sm text-foreground/70">AOV Target Uplift (bundles)</div>
            </div>
            <div className="rounded-lg border bg-background p-6 text-center">
              <div className="text-3xl font-bold text-primary">&gt;35%</div>
              <div className="mt-1 text-sm text-foreground/70">Repeat Purchase Goal</div>
            </div>
            <div className="rounded-lg border bg-background p-6 text-center">
              <div className="text-3xl font-bold text-primary">Sub‑5%</div>
              <div className="mt-1 text-sm text-foreground/70">Return Rate Target</div>
            </div>
            <div className="rounded-lg border bg-background p-6 text-center">
              <div className="text-3xl font-bold text-primary">Fast</div>
              <div className="mt-1 text-sm text-foreground/70">Fulfillment SLAs</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold text-primary">FAQs</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">Do you sell DTC or via marketplaces?</h3>
            <p className="mt-2 text-foreground/85">
              Both. We prioritize channels with the healthiest contribution margins.
            </p>
          </div>
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">How do you handle logistics?</h3>
            <p className="mt-2 text-foreground/85">
              Reliable 3PL partners, clear SLAs, and proactive customer communication.
            </p>
          </div>
        </div>
        <div className="mt-10">
          <Link
            href="/#contact"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Discuss your brand
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
