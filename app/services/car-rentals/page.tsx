import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import Link from "next/link"

export default function CarRentalsPage() {
  return (
    <main>
      <SiteHeader />
      <section className="relative isolate overflow-hidden bg-muted/10">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-primary">Car Rentals</h1>
              <p className="mt-4 text-foreground/85">
                We operate a lean, data‑driven rental fleet focused on utilization, customer experience, and sustainable
                unit economics.
              </p>
              <ul className="mt-6 grid gap-2 text-foreground/85">
                <li className="flex items-start gap-3">
                  <span className="h-2 w-2 translate-y-2 rounded-full bg-primary" />
                  Fleet acquisition and retention
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-2 w-2 translate-y-2 rounded-full bg-primary" />
                  Dynamic pricing and utilization
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-2 w-2 translate-y-2 rounded-full bg-primary" />
                  Operational excellence and support
                </li>
              </ul>
            </div>
            <div className="rounded-lg border bg-background p-2">
              <img
                alt="Leadspire car rentals"
                className="h-64 w-full rounded-md object-cover"
                src="/modern-car-fleet-lineup-at-sunset.jpg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold text-primary">Our Process</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">1. Acquire Right</h3>
            <p className="mt-2 text-foreground/85">Data‑backed SKUs, lifecycle planning, and diversified platforms.</p>
          </div>
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">2. Price & Protect</h3>
            <p className="mt-2 text-foreground/85">Dynamic pricing, insurance, vetting, and maintenance schedules.</p>
          </div>
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">3. Delight Customers</h3>
            <p className="mt-2 text-foreground/85">Frictionless delivery, clean vehicles, and responsive support.</p>
          </div>
        </div>
      </section>

      <section className="bg-muted/10">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-semibold text-primary">By the Numbers</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-lg border bg-background p-6 text-center">
              <div className="text-3xl font-bold text-primary">80–90%</div>
              <div className="mt-1 text-sm text-foreground/70">Target Utilization</div>
            </div>
            <div className="rounded-lg border bg-background p-6 text-center">
              <div className="text-3xl font-bold text-primary">4.9/5</div>
              <div className="mt-1 text-sm text-foreground/70">Avg. Experience</div>
            </div>
            <div className="rounded-lg border bg-background p-6 text-center">
              <div className="text-3xl font-bold text-primary">24/7</div>
              <div className="mt-1 text-sm text-foreground/70">Support Coverage</div>
            </div>
            <div className="rounded-lg border bg-background p-6 text-center">
              <div className="text-3xl font-bold text-primary">Lean</div>
              <div className="mt-1 text-sm text-foreground/70">OpEx Mindset</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold text-primary">FAQs</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">Which platforms do you use?</h3>
            <p className="mt-2 text-foreground/85">
              We leverage multiple marketplaces and direct bookings to balance demand and margin.
            </p>
          </div>
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">How do you manage damage risk?</h3>
            <p className="mt-2 text-foreground/85">
              Insurance, vetting, driver guidelines, and quick turn mechanical checks.
            </p>
          </div>
        </div>
        <div className="mt-10">
          <Link
            href="/#contact"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Partner with us
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
