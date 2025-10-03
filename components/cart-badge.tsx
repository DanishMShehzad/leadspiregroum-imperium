"use client"

import Link from "next/link"
import { useCart } from "@/hooks/use-cart"

export function CartBadge() {
  const { count } = useCart()
  return (
    <Link href="/cart" className="relative rounded-md border border-border px-3 py-1.5 text-sm hover:border-primary">
      Cart
      <span className="ml-2 inline-flex min-w-5 items-center justify-center rounded bg-primary px-1.5 text-xs font-semibold text-primary-foreground">
        {count}
      </span>
    </Link>
  )
}
