const API_URL = import.meta.env.VITE_API_URL ?? 'https://api.escuelajs.co/api/v1'

export type ListParams = {
  title?: string
  categoryId?: number
  offset?: number
  limit?: number
}

export async function fetchProducts(params: ListParams = {}) {
  const url = new URL(`${API_URL}/products`)
  if (params.title) url.searchParams.set('title', params.title)
  if (params.categoryId) url.searchParams.set('categoryId', String(params.categoryId))
  url.searchParams.set('offset', String(params.offset ?? 0))
  url.searchParams.set('limit', String(params.limit ?? 24))
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch products')
  return res.json()
}

export async function fetchProduct(id: string | number) {
  const res = await fetch(`${API_URL}/products/${id}`)
  if (!res.ok) throw new Error('Product not found')
  return res.json()
}

export async function fetchCategories() {
  const res = await fetch(`${API_URL}/categories`)
  if (!res.ok) throw new Error('Failed to fetch categories')
  return res.json()
}

export async function serverCommitCart(payload: unknown) {
  await new Promise(r => setTimeout(r, 500))

  if (Math.random() < 0.15) {
    throw new Error('Simulated server error while updating cart')
  }
  return { ok: true, payload }
}
