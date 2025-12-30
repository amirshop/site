export interface Product {
  id: string
  name: string
  slug: string
  description?: string
  price: number
  discountPrice?: number
  stock: number
  isActive: boolean
  image?: string
  images?: string[]
  tags?: { id: string; name: string; slug: string }[]
  categories?: { id: string; name: string; slug: string }[]
  createdAt: string | Date
  updatedAt: string | Date
}

export interface CreateProduct {
  name: string
  slug: string
  description?: string
  price: number
  discountPrice?: number
  stock: number
  isActive?: boolean
  image?: string
  tagIds?: string[]
  categoryIds?: string[]
}

export interface UpdateProduct extends Partial<CreateProduct> {
  id: string
}
