"use client"

import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"

export function AddToCartButton(props: { slug: string; name: string; price: number; imageUrl: string; qty?: number }) {
  const { addItem } = useCart()
  return (
    <Button
      onClick={() =>
        addItem({ slug: props.slug, name: props.name, price: props.price, imageUrl: props.imageUrl }, props.qty ?? 1)
      }
      className="bg-primary text-primary-foreground hover:opacity-90"
    >
      Add to bag
    </Button>
  )
}
