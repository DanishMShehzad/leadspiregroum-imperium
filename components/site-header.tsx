"use client"

import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { CartBadge } from "@/components/cart-badge"

export function SiteHeader() {
  return (
    <header className="w-full border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/images/leadspire-logo.png" alt="Leadspire Group logo" width={160} height={40} priority />
          <span className="sr-only">Leadspire Group</span>
        </Link>

        <nav className={cn("flex items-center gap-4 text-sm")}>
          <Link className="text-foreground/80 hover:text-primary" href="/">
            Home
          </Link>
          <Link className="text-foreground/80 hover:text-primary" href="/services">
            Services
          </Link>
          <Link className="text-foreground/80 hover:text-primary" href="/services/real-estate">
            Real Estate
          </Link>
          <Link className="text-foreground/80 hover:text-primary" href="/services/car-rentals">
            Car Rentals
          </Link>
          <Link className="text-foreground/80 hover:text-primary" href="/services/asset-management">
            Asset Mgmt
          </Link>
          <Link className="text-foreground/80 hover:text-primary" href="/services/e-commerce">
            E‑Commerce
          </Link>
          <Link className="text-foreground/80 hover:text-primary" href="/shop">
            Shop
          </Link>
          <CartBadge />
          <a className="text-foreground/80 hover:text-primary" href="/#contact">
            Contact
          </a>
        </nav>
      </div>
    </header>
  )
}
