export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  image?: string
  isActive: boolean
  sortOrder: number
  parentId?: string
  parent?: Category
  children?: Category[]
  createdAt: string | Date
  updatedAt: string | Date
}

