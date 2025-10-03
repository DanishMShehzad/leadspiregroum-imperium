"use client"

import useSWR from "swr"
import { currency } from "@/lib/products"

export type CartItem = {
  slug: string
  name: string
  price: number
  imageUrl: string
  qty: number
}

type CartState = {
  items: CartItem[]
}

const STORAGE_KEY = "leadspire_cart"

const isBrowser = typeof window !== "undefined"

function readStorage(): CartState {
  if (!isBrowser) return { items: [] }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as CartState) : { items: [] }
  } catch {
    return { items: [] }
  }
}

function writeStorage(state: CartState) {
  if (!isBrowser) return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function useCart() {
  const { data, mutate } = useSWR<CartState>(STORAGE_KEY, async () => readStorage(), {
    fallbackData: { items: [] },
  })

  const items = data?.items ?? []
  const count = items.reduce((n, i) => n + i.qty, 0)
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  const addItem = (item: Omit<CartItem, "qty">, qty = 1) => {
    const next = structuredClone(items)
    const existing = next.find((i) => i.slug === item.slug)
    if (existing) existing.qty += qty
    else next.push({ ...item, qty })
    const newState = { items: next }
    writeStorage(newState)
    mutate(newState, false)
  }

  const removeItem = (slug: string) => {
    const next = items.filter((i) => i.slug !== slug)
    const newState = { items: next }
    writeStorage(newState)
    mutate(newState, false)
  }

  const updateQty = (slug: string, qty: number) => {
    const next = items.map((i) => (i.slug === slug ? { ...i, qty: Math.max(1, qty) } : i))
    const newState = { items: next }
    writeStorage(newState)
    mutate(newState, false)
  }

  const clear = () => {
    const newState = { items: [] }
    writeStorage(newState)
    mutate(newState, false)
  }

  return { items, count, subtotal, addItem, removeItem, updateQty, clear, currency }
}
