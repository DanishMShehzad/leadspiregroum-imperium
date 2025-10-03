import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import Link from "next/link"

export default function RealEstatePage() {
  return (
    <main>
      <SiteHeader />
      <section className="relative isolate overflow-hidden bg-muted/10">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-primary">Real Estate</h1>
              <p className="mt-4 text-foreground/85">
                We invest in residential and select commercial assets with value‑add opportunities. Our approach
                balances cash flow, appreciation, and risk through disciplined underwriting and operational excellence.
              </p>
              <ul className="mt-6 grid gap-2 text-foreground/85">
                <li className="flex items-start gap-3">
                  <span className="h-2 w-2 translate-y-2 rounded-full bg-primary" />
                  Market research and acquisition
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-2 w-2 translate-y-2 rounded-full bg-primary" />
                  Renovation and property optimization
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-2 w-2 translate-y-2 rounded-full bg-primary" />
                  Long‑term portfolio management
                </li>
              </ul>
            </div>
            <div className="rounded-lg border bg-background p-2">
              <img
                alt="Leadspire Real Estate investments"
                className="h-64 w-full rounded-md object-cover"
                src="/modern-residential-real-estate-exterior-at-dusk.jpg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold text-primary">Our Process</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">1. Source & Underwrite</h3>
            <p className="mt-2 text-foreground/85">
              Deal flow via brokers, MLS, and off‑market channels. Conservative assumptions and stress tests.
            </p>
          </div>
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">2. Improve & Stabilize</h3>
            <p className="mt-2 text-foreground/85">
              Renovations that matter, professional management, and resident experience focus.
            </p>
          </div>
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">3. Hold & Optimize</h3>
            <p className="mt-2 text-foreground/85">
              Expense discipline, smart CapEx, and periodic refinance or disposition decisions.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-muted/10">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-semibold text-primary">By the Numbers</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-lg border bg-background p-6 text-center">
              <div className="text-3xl font-bold text-primary">7+</div>
              <div className="mt-1 text-sm text-foreground/70">Markets Evaluated</div>
            </div>
            <div className="rounded-lg border bg-background p-6 text-center">
              <div className="text-3xl font-bold text-primary">12–20%</div>
              <div className="mt-1 text-sm text-foreground/70">Target IRR Range</div>
            </div>
            <div className="rounded-lg border bg-background p-6 text-center">
              <div className="text-3xl font-bold text-primary">65%</div>
              <div className="mt-1 text-sm text-foreground/70">Max LTV Discipline</div>
            </div>
            <div className="rounded-lg border bg-background p-6 text-center">
              <div className="text-3xl font-bold text-primary">100%</div>
              <div className="mt-1 text-sm text-foreground/70">Ownership Mindset</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold text-primary">FAQs</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">What asset types do you prefer?</h3>
            <p className="mt-2 text-foreground/85">
              Primarily small‑to‑mid multifamily and select light commercial with clear value‑add levers.
            </p>
          </div>
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">How do you manage risk?</h3>
            <p className="mt-2 text-foreground/85">
              Conservative debt, strong reserves, and strict acquisition criteria with downside protection.
            </p>
          </div>
        </div>
        <div className="mt-10">
          <Link
            href="/#contact"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Let’s talk opportunities
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
